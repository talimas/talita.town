(function(){const c=document.documentElement;if(c.querySelector(":scope > .town-flow"))return;const o=document.createElement("canvas");o.className="town-flow",o.style.imageRendering="pixelated",o.setAttribute("aria-hidden","true");const e=o.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,powerPreference:"low-power"});if(!e)return;const x=`precision highp float;
uniform vec2 size; uniform float p[7];
uniform vec3 glow[4]; uniform vec3 ground;
float step4(vec2 c){ // the banner sky's own 4 by 4 dither
  vec2 a=mod(c,2.),b=mod(floor(c/2.),2.);
  float f,g2;
  f=a.x<.5?(a.y<.5?0.:3.):(a.y<.5?2.:1.); g2=b.x<.5?(b.y<.5?0.:3.):(b.y<.5?2.:1.);
  return (f*4.+g2+.5)/16.;
}
void main(){
  vec2 px=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y),cell=floor(px/2.);
  px=cell*2.+1.;
  vec2 q=px/size,at[4];
  at[0]=vec2(.06+.05*sin(p[0]),.20+.10*sin(p[3]));  // top left
  at[1]=vec2(.94+.05*sin(p[4]),.24+.12*sin(p[5]));  // top right
  at[2]=vec2(.07+.06*sin(p[5]),.86+.09*sin(p[0]));  // bottom left
  at[3]=vec2(.93+.05*sin(p[3]),.84+.10*sin(p[6]));  // bottom right
  float t=step4(cell),sum=0.; vec3 k=ground;
  for(int i=0;i<4;i++){ // where two glows meet, their dots mingle
    vec2 d=(q-at[i])/vec2(.22,.34);
    float before=sum;
    sum+=.42*exp(-dot(d,d))*(1.+.12*sin(p[1]+float(i)*1.7));
    if(before<=t&&sum>t)k=glow[i];
  }
  gl_FragColor=vec4(k,1.);
}`,d=(t,r)=>{const n=e.createShader(t);return e.shaderSource(n,r),e.compileShader(n),n},m=t=>[0,2,4].map(r=>parseInt(t.slice(r,r+2),16)/255),E=["d6dcfa","d3e9f8","d3e9f8","e3dcf8","e6eafa"].map(m),L=Array(5).fill("231b3f").map(m);let g,u,h,p;const v=()=>{const t=e.createProgram();return e.attachShader(t,d(e.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}")),e.attachShader(t,d(e.FRAGMENT_SHADER,x)),e.linkProgram(t),e.getProgramParameter(t,e.LINK_STATUS)?(e.useProgram(t),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.bindAttribLocation(t,0,"a"),e.vertexAttribPointer(e.getAttribLocation(t,"a"),2,e.FLOAT,!1,0,0),g=e.getUniformLocation(t,"size"),u=e.getUniformLocation(t,"p"),h=e.getUniformLocation(t,"glow"),p=e.getUniformLocation(t,"ground"),!0):!1};if(!v())return;const R=[.11,.42,.29,.13,.17,.21,.24],l=window.matchMedia("(prefers-reduced-motion: reduce)"),w=()=>c.getAttribute("saved-theme")==="dark";let b=Date.now()/1e3%1e6,s=0,f=0;const A=()=>{const t=Math.max(1,c.clientWidth),r=Math.max(1,window.innerHeight);(o.width!==t||o.height!==r)&&(o.width=t,o.height=r,e.viewport(0,0,t,r)),e.uniform2f(g,t,r);const n=w()?L:E;e.uniform3fv(h,n.slice(0,4).flat()),e.uniform3fv(p,n[4]),e.uniform1fv(u,R.map(F=>l.matches?0:b*F%(Math.PI*2))),e.drawArrays(e.TRIANGLES,0,3)},y=t=>{f=0,!e.isContextLost()&&(t-s>=30&&(b+=Math.min(t-s,100)/2e3,s=t,A()),!l.matches&&!w()&&(f=requestAnimationFrame(y)))},i=()=>{f||(s=0,f=requestAnimationFrame(y))};window.addEventListener("resize",i),document.addEventListener("themechange",()=>{A(),i()}),l.addEventListener("change",i),o.addEventListener("webglcontextlost",t=>t.preventDefault()),o.addEventListener("webglcontextrestored",()=>{v()&&(o.width=0,i())}),c.appendChild(o),i()})(),document.addEventListener("click",a=>{!a.target.closest?.(".town-back")||history.length<2||a.metaKey||a.ctrlKey||a.shiftKey||(a.preventDefault(),a.stopPropagation(),history.back())},!0);
