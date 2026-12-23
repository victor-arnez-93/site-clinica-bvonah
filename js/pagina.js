(function(){
  var C=CLIENTE,D=document,$=function(s,e){return(e||D).querySelector(s)},$$=function(s,e){return[].slice.call((e||D).querySelectorAll(s))};
  var calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function zap(m){return 'https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(m)}
  function sorteia(l){return l.length>1?l.slice(0,-1).join(', ')+' e '+l[l.length-1]:l[0]||''}
  if(D.body.classList.contains('bio'))$$('[data-zap]').forEach(function(a){a.dataset.zap=a.dataset.zap.replace('pelo site','pela bio')});
  $$('[data-zap]').forEach(function(a){a.href=zap(a.dataset.zap);a.target='_blank';a.rel='noopener'});
  $$('[data-link]').forEach(function(a){a.href=C[a.dataset.link];a.target='_blank';a.rel='noopener'});
  $$('[data-campo]').forEach(function(e){e.textContent=C[e.dataset.campo]});
  $$('[data-horarios]').forEach(function(t){C.horarios.forEach(function(h){var r=t.insertRow();r.insertCell().textContent=h[0];r.insertCell().textContent=h[1]})});

  // hifens opcionais, para o texto justificado não abrir buracos
  var V='aeiouáéíóúâêôãõà',re=new RegExp('(['+V+'][nrslm]?)(?=(?:[bcdfgpt][rl]|[cln]h|[bcçdfgjlmnpqrstvxz])['+V+'])','gi');
  $$('.s p,.lead').forEach(function(p){if(getComputedStyle(p).textAlign!=='justify')return;(function anda(n){[].slice.call(n.childNodes).forEach(function(k){
    if(k.nodeType===3)k.textContent=k.textContent.replace(/[a-zà-ú]{6,}/gi,function(w){return /^[A-ZÀ-Ú]/.test(w)?w:w.replace(re,function(m,a,i){return i+m.length<3||i+m.length>w.length-3?m:m+'\u00AD'})});
    else if(k.nodeType===1&&!k.dataset.campo)anda(k)})})(p)});
  // procura o espaçamento que deixa as palavras mais juntas; se não der, alinha à esquerda
  function maior(p){var w=D.createTreeWalker(p,4),n,m=0,r=D.createRange();while(n=w.nextNode())for(var i=n.data.indexOf(' ');i>-1;i=n.data.indexOf(' ',i+1)){r.setStart(n,i);r.setEnd(n,i+1);m=Math.max(m,r.getBoundingClientRect().width)}return m}
  function ajusta(){$$('main p').forEach(function(p){p.style.letterSpacing=p.style.textAlign='';if(getComputedStyle(p).textAlign!=='justify')return;
    var b=0,m=maior(p);if(m>9)[-.15,.15,-.3,.3,-.42,.45].forEach(function(l){p.style.letterSpacing=l+'px';var x=maior(p);if(x<m-.5){m=x;b=l}});p.style.letterSpacing=b?b+'px':'';if(m>13)p.style.textAlign='left'})}

  // o fio: uma linha só, que se desenha pela página conforme a rolagem
  var ns='http://www.w3.org/2000/svg',main=$('main'),svg=D.createElementNS(ns,'svg'),fio=D.createElementNS(ns,'path'),comp=0,ini=0,alt=0;svg.setAttribute('class','fio');svg.setAttribute('aria-hidden','true');svg.appendChild(fio);main.appendChild(svg);
  function traca(){var L=main.clientWidth,H=main.scrollHeight,m=L>860?Math.max(18,(L-1180)/4):9,lado=1,s=$$('.s',main),d='',r=L>860?46:26;
    s.forEach(function(x,i){var y=x.offsetTop+(L>860?46:28),X=lado>0?L-m:m,O=lado>0?m:L-m,c=L/2;
      if(!i){ini=y;d='M'+O+' '+(y-10)}
      // atravessa entre as seções com um laço de assinatura
      d+='C'+O+' '+(y+20)+' '+(c-lado*L*.3)+' '+(y+14)+' '+c+' '+y+'c'+(lado*r*1.5)+' '+(-r*.5)+' '+(lado*r*1.1)+' '+(-r*1.5)+' 0 '+(-r*1.3)+'c'+(-lado*r)+' '+(r*.2)+' '+(-lado*r*.4)+' '+(r*1.5)+' '+(lado*r*1.6)+' '+(r*1.4)+'S'+X+' '+(y+4)+' '+X+' '+(y+90);
      if(i<s.length-1)d+='V'+(s[i+1].offsetTop+(L>860?36:18));else d+='V'+(H-130)+'C'+X+' '+(H-50)+' '+(c+lado*L*.2)+' '+(H-46)+' '+c+' '+(H-46);lado=-lado});
    alt=H;svg.setAttribute('viewBox','0 0 '+L+' '+H);fio.setAttribute('d',d);comp=fio.getTotalLength();fio.style.strokeDasharray=comp;puxa()}
  function puxa(){if(!comp)return;var k=calmo?1:Math.min(1,Math.max(0,(scrollY+innerHeight*.72-ini)/(alt-ini-innerHeight*.3)));fio.style.strokeDashoffset=comp*(1-k)}
  var larg=0;function refaz(f){if(f===true||innerWidth!==larg){larg=innerWidth;ajusta();traca()}}
  (D.fonts&&D.fonts.ready?D.fonts.ready:Promise.resolve()).then(function(){refaz(true)});addEventListener('load',function(){refaz(true)});addEventListener('resize',function(){clearTimeout(refaz.t);refaz.t=setTimeout(refaz,200)});
  $$('details').forEach(function(d){d.addEventListener('toggle',function(){refaz(true)})});

  // entradas ao rolar
  var alvo=$$('.ap');
  if('IntersectionObserver' in window&&!calmo){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('v');o.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});alvo.forEach(function(e){o.observe(e)})}
  else alvo.forEach(function(e){e.classList.add('v')});

  // vídeos: tocam quando aparecem; o toque também inicia, se o aparelho bloquear
  var vs=$$('video');vs.forEach(function(v){v.muted=true});function toca(v){var p=v.play();if(p)p.catch(function(){})}
  if('IntersectionObserver' in window){var ov=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)toca(e.target);else{e.target.pause();if(!e.target.muted)som(false)}})},{threshold:.15});vs.forEach(function(v){ov.observe(v)})}else vs.forEach(toca);
  ['touchstart','click'].forEach(function(ev){D.addEventListener(ev,function(){vs.forEach(function(v){var r=v.getBoundingClientRect();if(v.paused&&r.bottom>0&&r.top<innerHeight)toca(v)})},{passive:true})});
  var bs=$('.som'),fala=$('#fala');function som(l){fala.muted=!l;bs.setAttribute('aria-pressed',l);$('span',bs).textContent=l?'Desligar o som':'Ouvir a doutora'}
  if(bs)bs.onclick=function(){var l=fala.muted;if(l)fala.currentTime=0;som(l);toca(fala)};

  // antes e depois
  $$('.comp').forEach(function(k){var i=$('input',k),mexeu=0;function pos(v){i.value=v;k.style.setProperty('--x',v+'%')}
    i.addEventListener('input',function(){mexeu=1;k.style.setProperty('--x',i.value+'%')});if(calmo||!('IntersectionObserver' in window))return;
    var ob=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;ob.disconnect();var t0=performance.now();(function f(t){if(mexeu)return;var q=Math.max(0,(t-t0-500)/2800);if(q>=1)return pos(50);pos(50+36*Math.sin(q*Math.PI*2)*(1-q*.35));requestAnimationFrame(f)})(t0)},{threshold:.5});ob.observe(k)});

  // espelho: o desenho muda conforme o que incomoda
  var sv=$('#sorriso');if(sv){
    var larguras=[54,43,45,36,28],x=0,t='',lista=[];
    larguras.forEach(function(w,n){[1,-1].forEach(function(l){lista.push({n:n,l:l,x:l>0?260+x:260-x-w,w:w-1.6})});x+=w});
    lista.forEach(function(q){var c=q.x+q.w/2,b=193-Math.pow((c-260)/205,2)*52-(q.n===1?5:0),a=92,w=q.w,X=q.x,r=q.n===2?w*.46:w*.24;
      t+='<path class="dt" data-n="'+q.n+'" data-l="'+q.l+'" d="M'+(X+w*.12)+' '+(a+14)+'Q'+c+' '+(a-10)+' '+(X+w*.88)+' '+(a+14)+'C'+(X+w*1.02)+' '+(a+40)+' '+(X+w)+' '+(b-24)+' '+(X+w)+' '+(b-r)+'Q'+(X+w)+' '+b+' '+(X+w-r)+' '+b+'H'+(X+r)+'Q'+X+' '+b+' '+X+' '+(b-r)+'C'+X+' '+(b-24)+' '+(X-w*.02)+' '+(a+40)+' '+(X+w*.12)+' '+(a+14)+'Z" fill="url(#esm)" stroke="#D9C6BE" stroke-width=".8"/>'});
    sv.innerHTML='<defs><linearGradient id="lab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B34F5F"/><stop offset=".45" stop-color="#D27A85"/><stop offset="1" stop-color="#B9525F"/></linearGradient><linearGradient id="esm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3E6DA"/><stop offset=".5" stop-color="#FFFDF9"/><stop offset="1" stop-color="#F4EFEC"/></linearGradient><linearGradient id="gen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9737C"/><stop offset="1" stop-color="#E59CA0"/></linearGradient><clipPath id="boca"><path d="M70 118C140 104 205 97 260 103C315 97 380 104 450 118C402 190 335 224 260 224C185 224 118 190 70 118Z"/></clipPath></defs>'
     +'<path d="M36 116C108 92 188 54 232 62C246 64 254 72 260 74C266 72 274 64 288 62C332 54 412 92 484 116C434 218 346 274 260 274C174 274 86 218 36 116Z" fill="url(#lab)"/><path d="M150 243C190 258 330 258 370 243C330 266 190 266 150 243Z" fill="#fff" opacity=".28"/>'
     +'<g clip-path="url(#boca)"><rect x="60" y="80" width="400" height="160" fill="#54141F"/><path d="M130 224C170 188 350 188 390 224Z" fill="#B9606B"/><path class="gg" d="M60 80H460V136C400 128 330 134 260 134S120 128 60 136Z" fill="url(#gen)"/><g class="arc">'+t+'</g><g class="am" opacity="0" style="mix-blend-mode:multiply;pointer-events:none">'+t.replace(/url\(#esm\)/g,'#F0CF86').replace(/stroke="#D9C6BE"/g,'stroke="none"')+'</g><path class="la" opacity="0" d="M290 194L317 195L316 172L309 178L304 186L295 188Z" fill="#54141F"/><path d="M70 118C140 104 205 97 260 103C315 97 380 104 450 118" fill="none" stroke="#5B1520" stroke-width="7" opacity=".28"/></g>';
    var dts=$$('.dt',sv),box=$('#espelho'),bt=$$('.chips button'),diz=$('.diz'),lev=$('#levar'),vago=diz.textContent;
    var giros={'0,1':-4,'0,-1':6,'1,1':9,'1,-1':-9,'2,1':-5,'2,-1':5,'3,1':4,'3,-1':-4};
    var pinta=function(){var on={};bt.forEach(function(b){on[b.dataset.e]=b.getAttribute('aria-pressed')==='true'});
      var sel=bt.filter(function(b){return b.getAttribute('aria-pressed')==='true'}),tem=sel.length>0;box.classList.toggle('aceso',tem);
      dts.forEach(function(p){var n=+p.dataset.n,l=+p.dataset.l,tx=0,ty=0,sx=1,sy=1,r=0;
        if(on.espaco){tx+=l*(n===0?7:n===1?9:8);sx=n<2?.95:1}if(on.torto){r=giros[n+','+l]||0;ty+=[0,-7,4,-3,0][n]}
        if(on.gengiva){ty+=0;sy*=.72}if(on.gasto){sy*=.84;ty-=on.gengiva?0:13}
        p.style.transformOrigin='50% '+(on.gasto&&!on.gengiva?'60%':'100%');p.style.transform='translate('+tx+'px,'+ty+'px) rotate('+r+'deg) scale('+sx+','+sy+')'});
      $('.gg',sv).style.transform=on.gengiva?'translateY(12px)':'';$('.am',sv).style.opacity=on.amarelo?.62:0;$('.la',sv).style.opacity=on.lascado?1:0;$('.la',sv).style.transform='translate('+(on.espaco?7:0)+'px,'+(on.gasto?-14:0)+'px)';
      var tr=[],q=[];sel.forEach(function(b){if(b.dataset.t){q.push(b.textContent.toLowerCase());if(tr.indexOf(b.dataset.t)<0)tr.push(b.dataset.t)}});
      diz.textContent=!tem?vago:tr.length?'Vale conversar sobre '+sorteia(tr)+'.':'Tudo bem. A avaliação existe para isso.';
      lev.href=zap(!tem?lev.dataset.zap:'Olá! Vim pelo site da Dra. Bárbara Von Ah e gostaria de agendar uma avaliação.'+(q.length?' No espelho, o que me incomoda: '+sorteia(q)+'.':'')+(on.duvida?' Ainda não sei qual tratamento é o ideal para mim.':''))};
    bt.forEach(function(b){b.onclick=function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');pinta()}});
    $('#limpar').onclick=function(){bt.forEach(function(b){b.setAttribute('aria-pressed',false)});pinta()}}

  $('.topo').onclick=function(){scrollTo({top:0,behavior:calmo?'auto':'smooth'})};
  function rola(){D.body.classList.toggle('desceu',scrollY>260);D.body.classList.toggle('fimpag',scrollY+innerHeight>D.documentElement.scrollHeight-90);puxa()}addEventListener('scroll',rola,{passive:true});rola();
})();
