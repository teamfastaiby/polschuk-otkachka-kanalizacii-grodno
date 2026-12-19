(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* меню */
  var bg=$('.bg'), nav=$('.nav');
  if(bg&&nav){bg.addEventListener('click',function(){var o=nav.classList.toggle('mopen');bg.setAttribute('aria-expanded',o?'true':'false')});}

  /* появление блоков */
  if('IntersectionObserver' in window && !reduce){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{threshold:.12,rootMargin:'0px 0px -8% 0px'});
    $$('.rv').forEach(function(el){io.observe(el)});
  } else { $$('.rv').forEach(function(el){el.classList.add('in')}); }

  /* лёгкий параллакс фото в герое */
  var hf=$('.hero__fig img');
  if(hf&&!reduce){
    var raf=false;
    window.addEventListener('scroll',function(){
      if(raf) return; raf=true;
      requestAnimationFrame(function(){
        var y=Math.min(window.scrollY,900);
        hf.style.transform='translate3d(0,'+(y*0.05)+'px,0) scale(1.03)';
        raf=false;
      });
    },{passive:true});
  }

  /* калькулятор рейсов */
  var L=$('#cL'), W=$('#cW'), D=$('#cD');
  if(L&&W&&D){
    var oV=$('#oVol'), oT=$('#oTrips'), oFill=$('#oFill'), oTxt=$('#oTankTxt'),
        lL=$('#lL'), lW=$('#lW'), lD=$('#lD'),
        tankFill=$('#tankFill'), tankClip=$('#tankClip');
    var CAP=9;
    function fmt(n,d){return n.toFixed(d===undefined?2:d).replace('.',',')}
    function calc(){
      var l=+L.value, w=+W.value, d=+D.value;
      lL.textContent=fmt(l,1)+' м'; lW.textContent=fmt(w,1)+' м'; lD.textContent=fmt(d,2)+' м';
      var v=l*w*d, trips=Math.max(1,Math.ceil(v/CAP-1e-9));
      oV.textContent=fmt(v)+' м³';
      oT.textContent=trips+' '+tripsWord(trips);
      var part=Math.min(v/CAP,1);
      var h=Math.round(part*150);
      if(tankFill) tankFill.setAttribute('height',h);
      if(tankClip) tankClip.setAttribute('y',210-h);
      if(oFill) oFill.textContent=(v>CAP+1e-9)?'цистерна полная':(fmt(Math.min(v,CAP),1)+' из 9 м³');
      if(oTxt) oTxt.textContent=v>CAP?('объём больше цистерны — нужно '+trips+' '+tripsWord(trips)):'помещается в одну цистерну';
    }
    function tripsWord(n){
      var a=n%10, b=n%100;
      if(a===1&&b!==11) return 'рейс';
      if(a>=2&&a<=4&&(b<10||b>=20)) return 'рейса';
      return 'рейсов';
    }
    [L,W,D].forEach(function(i){i.addEventListener('input',calc)});
    calc();
  }
})();
