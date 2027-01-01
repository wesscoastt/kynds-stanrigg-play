(function(){
/**
* @license
* Copyright 2010-2024 Three.js Authors
* SPDX-License-Identifier: MIT
*/
let a=1001,D=1008,O=1023,k=2300,i=`srgb`,e=`srgb-linear`,o=`linear`;var s=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}};let c=/* @__PURE__ */ `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),l=1234567,u=Math.PI/180,d=180/Math.PI;function f(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(c[e&255]+c[e>>8&255]+c[e>>16&255]+c[e>>24&255]+`-`+c[t&255]+c[t>>8&255]+`-`+c[t>>16&15|64]+c[t>>24&255]+`-`+c[n&63|128]+c[n>>8&255]+`-`+c[n>>16&255]+c[n>>24&255]+c[r&255]+c[r>>8&255]+c[r>>16&255]+c[r>>24&255]).toLowerCase()}function p(e,t,n){return Math.max(t,Math.min(n,e))}function m(e,t){return(e%t+t)%t}function h(e,t,n){return(1-n)*e+n*t}function g(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function _(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}let v={DEG2RAD:u,RAD2DEG:d,generateUUID:f,clamp:p,euclideanModulo:m,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:h,damp:function(e,t,n,r){return h(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(m(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(l=e);let t=l+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*u},radToDeg:function(e){return e*d},isPowerOfTwo:function(e){return!(e&e-1)&&e!==0},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:function(e){return 2**Math.floor(Math.log(e)/Math.LN2)},setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:_,denormalize:g};var y=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(p(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},b=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(x.makeScale(e,t)),this}rotate(e){return this.premultiply(x.makeRotation(-e)),this}translate(e,t){return this.premultiply(x.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};let x=/*@__PURE__*/ new b;function S(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function C(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}let w={enabled:!0,workingColorSpace:e,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=T(e.r),e.g=T(e.g),e.b=T(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=E(e.r),e.g=E(e.g),e.b=E(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?o:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function T(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function E(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}let t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329],A=/*@__PURE__*/ new b().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ee=/*@__PURE__*/ new b().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);w.define({[e]:{primaries:t,whitePoint:r,transfer:o,toXYZ:A,fromXYZ:ee,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:i},outputColorSpaceConfig:{drawingBufferColorSpace:i}},[i]:{primaries:t,whitePoint:r,transfer:`srgb`,toXYZ:A,fromXYZ:ee,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:i}}});let te;var ne=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{te===void 0&&(te=C(`canvas`)),te.width=e.width,te.height=e.height;let n=te.getContext(`2d`);e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=te}return t.width>2048||t.height>2048?(console.warn(`THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons`,e),t.toDataURL(`image/jpeg`,.6)):t.toDataURL(`image/png`)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=C(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=T(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(T(t[e]/255)*255):t[e]=T(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}};let re=0;var ie=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:re++}),this.uuid=f(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ae(r[t].image)):e.push(ae(r[t]))}else e=ae(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ae(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ne.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}let oe=0;var se=class e extends s{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=a,i=a,o=1006,s=D,c=O,l=1009,u=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oe++}),this.uuid=f(),this.name=``,this.source=new ie(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=o,this.minFilter=s,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new y(0,0),this.repeat=new y(1,1),this.center=new y(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new b,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x-=Math.floor(e.x);break;case a:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y-=Math.floor(e.y);break;case a:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};se.DEFAULT_IMAGE=null,se.DEFAULT_MAPPING=300,se.DEFAULT_ANISOTROPY=1;var ce=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},le=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(p(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(de.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(de.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ue.copy(this).projectOnVector(e),this.sub(ue)}reflect(e){return this.sub(ue.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(p(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};let ue=/*@__PURE__*/ new j,de=/*@__PURE__*/ new le;var fe=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(me.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(me.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=me.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,me):me.fromBufferAttribute(r,t),me.applyMatrix4(e.matrixWorld),this.expandByPoint(me);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),he.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),he.copy(e.boundingBox)),he.applyMatrix4(e.matrixWorld),this.union(he)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,me),me.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(it),at.subVectors(this.max,it),ge.subVectors(e.a,it),_e.subVectors(e.b,it),et.subVectors(e.c,it),tt.subVectors(_e,ge),nt.subVectors(et,_e),rt.subVectors(ge,et);let t=[0,-tt.z,tt.y,0,-nt.z,nt.y,0,-rt.z,rt.y,tt.z,0,-tt.x,nt.z,0,-nt.x,rt.z,0,-rt.x,-tt.y,tt.x,0,-nt.y,nt.x,0,-rt.y,rt.x,0];return!ct(t,ge,_e,et,at)||(t=[1,0,0,0,1,0,0,0,1],!ct(t,ge,_e,et,at))?!1:(ot.crossVectors(tt,nt),t=[ot.x,ot.y,ot.z],ct(t,ge,_e,et,at))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,me).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(me).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pe)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};let pe=[/*@__PURE__*/ new j,/*@__PURE__*/ new j,/*@__PURE__*/ new j,/*@__PURE__*/ new j,/*@__PURE__*/ new j,/*@__PURE__*/ new j,/*@__PURE__*/ new j,/*@__PURE__*/ new j],me=/*@__PURE__*/ new j,he=/*@__PURE__*/ new fe,ge=/*@__PURE__*/ new j,_e=/*@__PURE__*/ new j,et=/*@__PURE__*/ new j,tt=/*@__PURE__*/ new j,nt=/*@__PURE__*/ new j,rt=/*@__PURE__*/ new j,it=/*@__PURE__*/ new j,at=/*@__PURE__*/ new j,ot=/*@__PURE__*/ new j,st=/*@__PURE__*/ new j;function ct(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){st.fromArray(e,a);let o=i.x*Math.abs(st.x)+i.y*Math.abs(st.y)+i.z*Math.abs(st.z),s=t.dot(st),c=n.dot(st),l=r.dot(st);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}let lt=/*@__PURE__*/ new fe,ut=/*@__PURE__*/ new j,dt=/*@__PURE__*/ new j;var ft=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?lt.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ut.subVectors(e,this.center);let t=ut.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ut,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dt.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ut.copy(e.center).add(dt)),this.expandByPoint(ut.copy(e.center).sub(dt)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}};let pt=/*@__PURE__*/ new j,mt=/*@__PURE__*/ new j,ht=/*@__PURE__*/ new j,gt=/*@__PURE__*/ new j,_t=/*@__PURE__*/ new j,en=/*@__PURE__*/ new j,tn=/*@__PURE__*/ new j;var nn=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pt.copy(this.origin).addScaledVector(this.direction,t),pt.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){mt.copy(e).add(t).multiplyScalar(.5),ht.copy(t).sub(e).normalize(),gt.copy(this.origin).sub(mt);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ht),o=gt.dot(this.direction),s=-gt.dot(ht),c=gt.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(mt).addScaledVector(ht,d),f}intersectSphere(e,t){pt.subVectors(e.center,this.origin);let n=pt.dot(this.direction),r=pt.dot(pt)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pt)!==null}intersectTriangle(e,t,n,r,i){_t.subVectors(t,e),en.subVectors(n,e),tn.crossVectors(_t,en);let a=this.direction.dot(tn),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gt.subVectors(this.origin,e);let s=o*this.direction.dot(en.crossVectors(gt,en));if(s<0)return null;let c=o*this.direction.dot(_t.cross(gt));if(c<0||s+c>a)return null;let l=-o*gt.dot(tn);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/an.setFromMatrixColumn(e,0).length(),i=1/an.setFromMatrixColumn(e,1).length(),a=1/an.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sn,e,cn)}lookAt(e,t,n){let r=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ln.crossVectors(n,dn),ln.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ln.crossVectors(n,dn)),ln.normalize(),un.crossVectors(dn,ln),r[0]=ln.x,r[4]=un.x,r[8]=dn.x,r[1]=ln.y,r[5]=un.y,r[9]=dn.y,r[2]=ln.z,r[6]=un.z,r[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],ne=r[3],re=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*k+c*ne,i[4]=a*S+o*E+s*A+c*re,i[8]=a*C+o*D+s*ee+c*ie,i[12]=a*w+o*O+s*te+c*ae,i[1]=l*x+u*T+d*k+f*ne,i[5]=l*S+u*E+d*A+f*re,i[9]=l*C+u*D+d*ee+f*ie,i[13]=l*w+u*O+d*te+f*ae,i[2]=p*x+m*T+h*k+g*ne,i[6]=p*S+m*E+h*A+g*re,i[10]=p*C+m*D+h*ee+g*ie,i[14]=p*w+m*O+h*te+g*ae,i[3]=_*x+v*T+y*k+b*ne,i[7]=_*S+v*E+y*A+b*re,i[11]=_*C+v*D+y*ee+b*ie,i[15]=_*w+v*O+y*te+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=an.set(r[0],r[1],r[2]).length(),a=an.set(r[4],r[5],r[6]).length(),o=an.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],on.copy(this);let s=1/i,c=1/a,l=1/o;return on.elements[0]*=s,on.elements[1]*=s,on.elements[2]*=s,on.elements[4]*=c,on.elements[5]*=c,on.elements[6]*=c,on.elements[8]*=l,on.elements[9]*=l,on.elements[10]*=l,t.setFromRotationMatrix(on),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=2e3){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===2e3)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else if(o===2001)f=-a/(a-i),p=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=2e3){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===2e3)p=(a+i)*u,m=-2*u;else if(o===2001)p=i*u,m=-1*u;else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};let an=/*@__PURE__*/ new j,on=/*@__PURE__*/ new rn,sn=/*@__PURE__*/ new j(0,0,0),cn=/*@__PURE__*/ new j(1,1,1),ln=/*@__PURE__*/ new j,un=/*@__PURE__*/ new j,dn=/*@__PURE__*/ new j,fn=/*@__PURE__*/ new rn,pn=/*@__PURE__*/ new le;var mn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(p(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-p(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(p(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-p(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(p(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-p(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pn.setFromEuler(this),this.setFromQuaternion(pn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER=`XYZ`;var hn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}};let gn=0,_n=/*@__PURE__*/ new j,er=/*@__PURE__*/ new le,tr=/*@__PURE__*/ new rn,nr=/*@__PURE__*/ new j,rr=/*@__PURE__*/ new j,ir=/*@__PURE__*/ new j,ar=/*@__PURE__*/ new le,or=/*@__PURE__*/ new j(1,0,0),sr=/*@__PURE__*/ new j(0,1,0),cr=/*@__PURE__*/ new j(0,0,1),lr={type:`added`},ur={type:`removed`},dr={type:`childadded`,child:null},fr={type:`childremoved`,child:null};var pr=class e extends s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gn++}),this.uuid=f(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new j,n=new mn,r=new le,i=new j(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rn},normalMatrix:{value:new b}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(or,e)}rotateY(e){return this.rotateOnAxis(sr,e)}rotateZ(e){return this.rotateOnAxis(cr,e)}translateOnAxis(e,t){return _n.copy(e).applyQuaternion(this.quaternion),this.position.add(_n.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(or,e)}translateY(e){return this.translateOnAxis(sr,e)}translateZ(e){return this.translateOnAxis(cr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nr.copy(e):nr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tr.lookAt(rr,nr,this.up):tr.lookAt(nr,rr,this.up),this.quaternion.setFromRotationMatrix(tr),r&&(tr.extractRotation(r.matrixWorld),er.setFromRotationMatrix(tr),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lr),dr.child=e,this.dispatchEvent(dr),dr.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ur),fr.child=e,this.dispatchEvent(fr),fr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lr),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,ir),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,ar,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(e=>({boxInitialized:e.boxInitialized,boxMin:e.box.min.toArray(),boxMax:e.box.max.toArray(),sphereInitialized:e.sphereInitialized,sphereRadius:e.sphere.radius,sphereCenter:e.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};pr.DEFAULT_UP=/*@__PURE__*/ new j(0,1,0),pr.DEFAULT_MATRIX_AUTO_UPDATE=!0,pr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;let mr=/*@__PURE__*/ new j,hr=/*@__PURE__*/ new j,gr=/*@__PURE__*/ new j,_r=/*@__PURE__*/ new j,ei=/*@__PURE__*/ new j,ti=/*@__PURE__*/ new j,ni=/*@__PURE__*/ new j,ri=/*@__PURE__*/ new j,ii=/*@__PURE__*/ new j,ai=/*@__PURE__*/ new j,oi=/*@__PURE__*/ new ce,si=/*@__PURE__*/ new ce,ci=/*@__PURE__*/ new ce;var li=class e{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),mr.subVectors(e,t),r.cross(mr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){mr.subVectors(r,t),hr.subVectors(n,t),gr.subVectors(e,t);let a=mr.dot(mr),o=mr.dot(hr),s=mr.dot(gr),c=hr.dot(hr),l=hr.dot(gr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_r)!==null&&_r.x>=0&&_r.y>=0&&_r.x+_r.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,_r)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,_r.x),s.addScaledVector(a,_r.y),s.addScaledVector(o,_r.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return oi.setScalar(0),si.setScalar(0),ci.setScalar(0),oi.fromBufferAttribute(e,t),si.fromBufferAttribute(e,n),ci.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oi,i.x),a.addScaledVector(si,i.y),a.addScaledVector(ci,i.z),a}static isFrontFacing(e,t,n,r){return mr.subVectors(n,t),hr.subVectors(e,t),mr.cross(hr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mr.subVectors(this.c,this.b),hr.subVectors(this.a,this.b),mr.cross(hr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ei.subVectors(r,n),ti.subVectors(i,n),ri.subVectors(e,n);let s=ei.dot(ri),c=ti.dot(ri);if(s<=0&&c<=0)return t.copy(n);ii.subVectors(e,r);let l=ei.dot(ii),u=ti.dot(ii);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(ei,a);ai.subVectors(e,i);let f=ei.dot(ai),p=ti.dot(ai);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ti,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ni.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ni,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ei,a).addScaledVector(ti,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};let ui={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},di={h:0,s:0,l:0},fi={h:0,s:0,l:0};function pi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var mi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=i){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,w.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=w.workingColorSpace){return this.r=e,this.g=t,this.b=n,w.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=w.workingColorSpace){if(e=m(e,1),t=p(t,0,1),n=p(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=pi(i,r,e+1/3),this.g=pi(i,r,e),this.b=pi(i,r,e-1/3)}return w.toWorkingColorSpace(this,r),this}setStyle(e,t=i){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=i){let n=ui[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=T(e.r),this.g=T(e.g),this.b=T(e.b),this}copyLinearToSRGB(e){return this.r=E(e.r),this.g=E(e.g),this.b=E(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=i){return w.fromWorkingColorSpace(hi.copy(this),e),Math.round(p(hi.r*255,0,255))*65536+Math.round(p(hi.g*255,0,255))*256+Math.round(p(hi.b*255,0,255))}getHexString(e=i){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=w.workingColorSpace){w.fromWorkingColorSpace(hi.copy(this),t);let n=hi.r,r=hi.g,i=hi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=w.workingColorSpace){return w.fromWorkingColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=i){w.fromWorkingColorSpace(hi.copy(this),e);let t=hi.r,n=hi.g,r=hi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(fi);let n=h(di.h,fi.h,t),r=h(di.s,fi.s,t),i=h(di.l,fi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};let hi=/*@__PURE__*/ new mi;mi.NAMES=ui;let gi=0;var _i=class extends s{static get type(){return`Material`}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gi++}),this.uuid=f(),this.name=``,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn(`Material: onBuild() has been removed.`)}},ea=class extends _i{static get type(){return`MeshBasicMaterial`}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new mi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};let ta=/*@__PURE__*/ function(){let e=/* @__PURE__ */ new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=/* @__PURE__ */ new Uint32Array(512),i=/* @__PURE__ */ new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=/* @__PURE__ */ new Uint32Array(2048),o=/* @__PURE__ */ new Uint32Array(64),s=/* @__PURE__ */ new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),na={toHalfFloat:function(e){Math.abs(e)>65504&&console.warn(`THREE.DataUtils.toHalfFloat(): Value out of range.`),e=p(e,-65504,65504),ta.floatView[0]=e;let t=ta.uint32View[0],n=t>>23&511;return ta.baseTable[n]+((t&8388607)>>ta.shiftTable[n])},fromHalfFloat:function(e){let t=e>>10;return ta.uint32View[0]=ta.mantissaTable[ta.offsetTable[t]+(e&1023)]+ta.exponentTable[t],ta.floatView[0]}},ra=/*@__PURE__*/ new j,ia=/*@__PURE__*/ new y;var aa=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ia.fromBufferAttribute(this,t),ia.applyMatrix3(e),this.setXY(t,ia.x,ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXYZ(t,ra.x,ra.y,ra.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix4(e),this.setXYZ(t,ra.x,ra.y,ra.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyNormalMatrix(e),this.setXYZ(t,ra.x,ra.y,ra.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.transformDirection(e),this.setXYZ(t,ra.x,ra.y,ra.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=g(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=g(t,this.array)),t}setX(e,t){return this.normalized&&(t=_(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=g(t,this.array)),t}setY(e,t){return this.normalized&&(t=_(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=g(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=g(t,this.array)),t}setW(e,t){return this.normalized&&(t=_(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_(t,this.array),n=_(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=_(t,this.array),n=_(n,this.array),r=_(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=_(t,this.array),n=_(n,this.array),r=_(r,this.array),i=_(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},oa=class extends aa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},sa=class extends aa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},M=class extends aa{constructor(e,t,n){super(new Float32Array(e),t,n)}};let ca=0,la=/*@__PURE__*/ new rn,ua=/*@__PURE__*/ new pr,da=/*@__PURE__*/ new j,fa=/*@__PURE__*/ new fe,pa=/*@__PURE__*/ new fe,ma=/*@__PURE__*/ new j;var ha=class e extends s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ca++}),this.uuid=f(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(S(e)?sa:oa)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new b().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return la.makeRotationFromQuaternion(e),this.applyMatrix4(la),this}rotateX(e){return la.makeRotationX(e),this.applyMatrix4(la),this}rotateY(e){return la.makeRotationY(e),this.applyMatrix4(la),this}rotateZ(e){return la.makeRotationZ(e),this.applyMatrix4(la),this}translate(e,t,n){return la.makeTranslation(e,t,n),this.applyMatrix4(la),this}scale(e,t,n){return la.makeScale(e,t,n),this.applyMatrix4(la),this}lookAt(e){return ua.lookAt(e),ua.updateMatrix(),this.applyMatrix4(ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(da).negate(),this.translate(da.x,da.y,da.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new M(t,3))}else{for(let n=0,r=t.count;n<r;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fe);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fa.setFromBufferAttribute(n),this.morphTargetsRelative?(ma.addVectors(this.boundingBox.min,fa.min),this.boundingBox.expandByPoint(ma),ma.addVectors(this.boundingBox.max,fa.max),this.boundingBox.expandByPoint(ma)):(this.boundingBox.expandByPoint(fa.min),this.boundingBox.expandByPoint(fa.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ft);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new j,1/0);else if(e){let n=this.boundingSphere.center;if(fa.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pa.setFromBufferAttribute(n),this.morphTargetsRelative?(ma.addVectors(fa.min,pa.min),fa.expandByPoint(ma),ma.addVectors(fa.max,pa.max),fa.expandByPoint(ma)):(fa.expandByPoint(pa.min),fa.expandByPoint(pa.max))}fa.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ma.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ma));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ma.fromBufferAttribute(a,t),o&&(da.fromBufferAttribute(e,t),ma.add(da)),r=Math.max(r,n.distanceToSquared(ma))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new aa(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new j,s[e]=new j;let c=new j,l=new j,u=new j,d=new y,f=new y,p=new y,m=new j,h=new j;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new j,b=new j,x=new j,S=new j;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];v.copy(t),v.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)C(e.getX(t+0)),C(e.getX(t+1)),C(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new aa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new j,i=new j,a=new j,o=new j,s=new j,c=new j,l=new j,u=new j;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ma.fromBufferAttribute(e,t),ma.normalize(),e.setXYZ(t,ma.x,ma.y,ma.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new aa(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}};let ga=/*@__PURE__*/ new rn,_a=/*@__PURE__*/ new nn,eo=/*@__PURE__*/ new ft,to=/*@__PURE__*/ new j,no=/*@__PURE__*/ new j,ro=/*@__PURE__*/ new j,io=/*@__PURE__*/ new j,ao=/*@__PURE__*/ new j,oo=/*@__PURE__*/ new j,so=/*@__PURE__*/ new j,co=/*@__PURE__*/ new j;var N=class extends pr{constructor(e=new ha,t=new ea){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){oo.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ao.fromBufferAttribute(s,e),a?oo.addScaledVector(ao,r):oo.addScaledVector(ao.sub(t),r))}t.add(oo)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(i),_a.copy(e.ray).recast(e.near),eo.containsPoint(_a.origin)===!1&&(_a.intersectSphere(eo,to)===null||_a.origin.distanceToSquared(to)>(e.far-e.near)**2)||(ga.copy(i).invert(),_a.copy(e.ray).applyMatrix4(ga),(n.boundingBox===null||_a.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,_a)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=uo(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=uo(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=uo(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=uo(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function lo(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;co.copy(s),co.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(co);return c<n.near||c>n.far?null:{distance:c,point:co.clone(),object:e}}function uo(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,no),e.getVertexPosition(c,ro),e.getVertexPosition(l,io);let u=lo(e,t,n,r,no,ro,io,so);if(u){let e=new j;li.getBarycoord(so,no,ro,io,e),i&&(u.uv=li.getInterpolatedAttribute(i,s,c,l,e,new y)),a&&(u.uv1=li.getInterpolatedAttribute(a,s,c,l,e,new y)),o&&(u.normal=li.getInterpolatedAttribute(o,s,c,l,e,new j),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new j,materialIndex:0};li.getNormal(no,ro,io,t.normal),u.face=t,u.barycoord=e}return u}var fo=class e extends ha{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new M(c,3)),this.setAttribute(`normal`,new M(l,3)),this.setAttribute(`uv`,new M(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new j;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function po(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function mo(e){let t={};for(let n=0;n<e.length;n++){let r=po(e[n]);for(let e in r)t[e]=r[e]}return t}function ho(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}var go=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_o=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,es=class extends _i{static get type(){return`ShaderMaterial`}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=go,this.fragmentShader=_o,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=po(e.uniforms),this.uniformsGroups=ho(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ts=class e extends ha{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new M(p,3)),this.setAttribute(`normal`,new M(m,3)),this.setAttribute(`uv`,new M(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};let P={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},F={common:{diffuse:{value:/*@__PURE__*/ new mi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:/*@__PURE__*/ new b},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new b},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:/*@__PURE__*/ new b}},envmap:{envMap:{value:null},envMapRotation:{value:/*@__PURE__*/ new b},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:/*@__PURE__*/ new b}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:/*@__PURE__*/ new b}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:/*@__PURE__*/ new b},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:/*@__PURE__*/ new b},normalScale:{value:/*@__PURE__*/ new y(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:/*@__PURE__*/ new b},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:/*@__PURE__*/ new b}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:/*@__PURE__*/ new b}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:/*@__PURE__*/ new b}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:/*@__PURE__*/ new mi(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:/*@__PURE__*/ new mi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new b},alphaTest:{value:0},uvTransform:{value:/*@__PURE__*/ new b}},sprite:{diffuse:{value:/*@__PURE__*/ new mi(0xffffff)},opacity:{value:1},center:{value:/*@__PURE__*/ new y(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:/*@__PURE__*/ new b},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new b},alphaTest:{value:0}}},ns={basic:{uniforms:/*@__PURE__*/ mo([F.common,F.specularmap,F.envmap,F.aomap,F.lightmap,F.fog]),vertexShader:P.meshbasic_vert,fragmentShader:P.meshbasic_frag},lambert:{uniforms:/*@__PURE__*/ mo([F.common,F.specularmap,F.envmap,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.fog,F.lights,{emissive:{value:/*@__PURE__*/ new mi(0)}}]),vertexShader:P.meshlambert_vert,fragmentShader:P.meshlambert_frag},phong:{uniforms:/*@__PURE__*/ mo([F.common,F.specularmap,F.envmap,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.fog,F.lights,{emissive:{value:/*@__PURE__*/ new mi(0)},specular:{value:/*@__PURE__*/ new mi(1118481)},shininess:{value:30}}]),vertexShader:P.meshphong_vert,fragmentShader:P.meshphong_frag},standard:{uniforms:/*@__PURE__*/ mo([F.common,F.envmap,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.roughnessmap,F.metalnessmap,F.fog,F.lights,{emissive:{value:/*@__PURE__*/ new mi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:P.meshphysical_vert,fragmentShader:P.meshphysical_frag},toon:{uniforms:/*@__PURE__*/ mo([F.common,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.gradientmap,F.fog,F.lights,{emissive:{value:/*@__PURE__*/ new mi(0)}}]),vertexShader:P.meshtoon_vert,fragmentShader:P.meshtoon_frag},matcap:{uniforms:/*@__PURE__*/ mo([F.common,F.bumpmap,F.normalmap,F.displacementmap,F.fog,{matcap:{value:null}}]),vertexShader:P.meshmatcap_vert,fragmentShader:P.meshmatcap_frag},points:{uniforms:/*@__PURE__*/ mo([F.points,F.fog]),vertexShader:P.points_vert,fragmentShader:P.points_frag},dashed:{uniforms:/*@__PURE__*/ mo([F.common,F.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:P.linedashed_vert,fragmentShader:P.linedashed_frag},depth:{uniforms:/*@__PURE__*/ mo([F.common,F.displacementmap]),vertexShader:P.depth_vert,fragmentShader:P.depth_frag},normal:{uniforms:/*@__PURE__*/ mo([F.common,F.bumpmap,F.normalmap,F.displacementmap,{opacity:{value:1}}]),vertexShader:P.meshnormal_vert,fragmentShader:P.meshnormal_frag},sprite:{uniforms:/*@__PURE__*/ mo([F.sprite,F.fog]),vertexShader:P.sprite_vert,fragmentShader:P.sprite_frag},background:{uniforms:{uvTransform:{value:/*@__PURE__*/ new b},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:P.background_vert,fragmentShader:P.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:/*@__PURE__*/ new b}},vertexShader:P.backgroundCube_vert,fragmentShader:P.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:P.cube_vert,fragmentShader:P.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:P.equirect_vert,fragmentShader:P.equirect_frag},distanceRGBA:{uniforms:/*@__PURE__*/ mo([F.common,F.displacementmap,{referencePosition:{value:/*@__PURE__*/ new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:P.distanceRGBA_vert,fragmentShader:P.distanceRGBA_frag},shadow:{uniforms:/*@__PURE__*/ mo([F.lights,F.fog,{color:{value:/*@__PURE__*/ new mi(0)},opacity:{value:1}}]),vertexShader:P.shadow_vert,fragmentShader:P.shadow_frag}};ns.physical={uniforms:/*@__PURE__*/ mo([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:/*@__PURE__*/ new b},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:/*@__PURE__*/ new b},clearcoatNormalScale:{value:/*@__PURE__*/ new y(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:/*@__PURE__*/ new b},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:/*@__PURE__*/ new b},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:/*@__PURE__*/ new b},sheen:{value:0},sheenColor:{value:/*@__PURE__*/ new mi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:/*@__PURE__*/ new b},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:/*@__PURE__*/ new b},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:/*@__PURE__*/ new b},transmissionSamplerSize:{value:/*@__PURE__*/ new y},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:/*@__PURE__*/ new b},attenuationDistance:{value:0},attenuationColor:{value:/*@__PURE__*/ new mi(0)},specularColor:{value:/*@__PURE__*/ new mi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:/*@__PURE__*/ new b},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:/*@__PURE__*/ new b},anisotropyVector:{value:/*@__PURE__*/ new y},anisotropyMap:{value:null},anisotropyMapTransform:{value:/*@__PURE__*/ new b}}]),vertexShader:P.meshphysical_vert,fragmentShader:P.meshphysical_frag};let rs=(1+Math.sqrt(5))/2,is=1/rs;-rs,-is,-is;var as=class extends pr{constructor(){super(),this.isGroup=!0,this.type=`Group`}};let os=/*@__PURE__*/ new j,ss=/*@__PURE__*/ new ce,cs=/*@__PURE__*/ new ce,ls=/*@__PURE__*/ new j,us=/*@__PURE__*/ new rn,ds=/*@__PURE__*/ new j,fs=/*@__PURE__*/ new ft,ps=/*@__PURE__*/ new rn,ms=/*@__PURE__*/ new nn;var hs=class extends N{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=`attached`,this.bindMatrix=new rn,this.bindMatrixInverse=new rn,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fe),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ds),this.boundingBox.expandByPoint(ds)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ft),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ds),this.boundingSphere.expandByPoint(ds)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fs.copy(this.boundingSphere),fs.applyMatrix4(r),e.ray.intersectsSphere(fs)!==!1&&(ps.copy(r).invert(),ms.copy(e.ray).applyMatrix4(ps),this.boundingBox===null||ms.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ms))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ce,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn(`THREE.SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ss.fromBufferAttribute(r.attributes.skinIndex,e),cs.fromBufferAttribute(r.attributes.skinWeight,e),os.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let e=0;e<4;e++){let r=cs.getComponent(e);if(r!==0){let i=ss.getComponent(e);us.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(ls.copy(os).applyMatrix4(us),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},gs=class extends pr{constructor(){super(),this.isBone=!0,this.type=`Bone`}},_s=class extends se{constructor(e=null,t=1,n=1,r,i,a,o,s,c=1003,l=1003,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};let ec=/*@__PURE__*/ new rn,tc=/*@__PURE__*/ new rn;var nc=class e{constructor(e=[],t=[]){this.uuid=f(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn(`THREE.Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new rn)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new rn;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:tc;ec.multiplyMatrices(i,t[r]),ec.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _s(t,e,e,O,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(console.warn(`THREE.Skeleton: No bone found with UUID:`,r),i=new gs),this.bones.push(i),this.boneInverses.push(new rn().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},rc=class extends se{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ic=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200}getPoint(){return console.warn(`THREE.Curve: .getPoint() not implemented.`),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new y:new j);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new j,r=[],i=[],a=[],o=new j,s=new rn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new j)}i[0]=new j,a[0]=new j;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(p(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(p(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ac=class extends ic{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new y){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},oc=class extends ac{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function sc(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}let cc=/*@__PURE__*/ new j,lc=/*@__PURE__*/ new sc,uc=/*@__PURE__*/ new sc,dc=/*@__PURE__*/ new sc;var fc=class extends ic{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new j){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(cc.subVectors(n[0],n[1]).add(n[0]),s=cc);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(cc.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=cc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),lc.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),uc.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),dc.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(lc.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),uc.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),dc.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(lc.calc(o),uc.calc(o),dc.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new j().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pc(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function mc(e,t){let n=1-e;return n*n*t}function hc(e,t){return 2*(1-e)*e*t}function gc(e,t){return e*e*t}function _c(e,t,n,r){return mc(e,t)+hc(e,n)+gc(e,r)}function el(e,t){let n=1-e;return n*n*n*t}function tl(e,t){let n=1-e;return 3*n*n*e*t}function nl(e,t){return 3*(1-e)*e*e*t}function rl(e,t){return e*e*e*t}function il(e,t,n,r,i){return el(e,t)+tl(e,n)+nl(e,r)+rl(e,i)}var al=class extends ic{constructor(e=new y,t=new y,n=new y,r=new y){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new y){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(il(e,n.x,r.x,i.x,a.x),il(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ol=class extends ic{constructor(e=new j,t=new j,n=new j,r=new j){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new j){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(il(e,n.x,r.x,i.x,a.x),il(e,n.y,r.y,i.y,a.y),il(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sl=class extends ic{constructor(e=new y,t=new y){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new y){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends ic{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new j){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends ic{constructor(e=new y,t=new y,n=new y){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new y){let n=this.v0,r=this.v1,i=this.v2;return t.set(_c(e,n.x,r.x,i.x),_c(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends ic{constructor(e=new j,t=new j,n=new j){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){let n=this.v0,r=this.v1,i=this.v2;return t.set(_c(e,n.x,r.x,i.x),_c(e,n.y,r.y,i.y),_c(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends ic{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new y){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(pc(a,o.x,s.x,c.x,l.x),pc(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new y().fromArray(n))}return this}},fl=/*#__PURE__*/ Object.freeze({__proto__:null,ArcCurve:oc,CatmullRomCurve3:fc,CubicBezierCurve:al,CubicBezierCurve3:ol,EllipseCurve:ac,LineCurve:sl,LineCurve3:cl,QuadraticBezierCurve:ll,QuadraticBezierCurve3:ul,SplineCurve:dl}),pl=class extends ic{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new fl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new fl[n.type]().fromJSON(n))}return this}},ml=class extends pl{constructor(e){super(),this.type=`Path`,this.currentPoint=new y,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new sl(this.currentPoint.clone(),new y(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ll(this.currentPoint.clone(),new y(e,t),new y(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new al(this.currentPoint.clone(),new y(e,t),new y(n,r),new y(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new dl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ac(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hl=class e extends ha{constructor(e=[new y(0,-.5),new y(.5,0),new y(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=p(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new j,d=new y,f=new j,m=new j,h=new j,g=0,_=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:g=e[t+1].x-e[t].x,_=e[t+1].y-e[t].y,f.x=+_,f.y=-g,f.z=_*0,h.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(h.x,h.y,h.z);break;default:g=e[t+1].x-e[t].x,_=e[t+1].y-e[t].y,f.x=+_,f.y=-g,f.z=_*0,m.copy(f),f.x+=h.x,f.y+=h.y,f.z+=h.z,f.normalize(),s.push(f.x,f.y,f.z),h.copy(m)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new M(a,3)),this.setAttribute(`uv`,new M(o,2)),this.setAttribute(`normal`,new M(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},gl=class e extends hl{constructor(e=1,t=1,n=4,r=8){let i=new ml;i.absarc(0,-t/2,e,Math.PI*1.5,0),i.absarc(0,t/2,e,0,Math.PI*.5),super(i.getPoints(n),r),this.type=`CapsuleGeometry`,this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(t){return new e(t.radius,t.length,t.capSegments,t.radialSegments)}},_l=class e extends ha{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new j,l=new y;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new M(a,3)),this.setAttribute(`normal`,new M(o,3)),this.setAttribute(`uv`,new M(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},eu=class e extends ha{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new j,_=new j,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new M(u,3)),this.setAttribute(`normal`,new M(d,3)),this.setAttribute(`uv`,new M(f,2));function _(n){let i=p,a=new y,m=new j,_=0,v=n===!0?e:t,b=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*b,0),d.push(0,b,0),f.push(.5,.5),p++;let x=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*b,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,b,0),a.x=n*.5+.5,a.y=i*.5*b+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=x+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tu=class e extends eu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nu=class extends ml{constructor(e){super(e),this.uuid=f(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ml().fromJSON(n))}return this}};let ru={triangulate:function(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=iu(e,0,i,n,!0),o=[],s,c,l,u,d,f,p;if(!a||a.next===a.prev)return o;if(r&&(a=du(e,t,a,n)),e.length>80*n){s=l=e[0],c=u=e[1];for(let t=n;t<i;t+=n)d=e[t],f=e[t+1],d<s&&(s=d),f<c&&(c=f),d>l&&(l=d),f>u&&(u=f);p=Math.max(l-s,u-c),p=p===0?0:32767/p}return ou(a,o,n,s,c,p,0),o}};function iu(e,t,n,r,i){let a,o;if(i===gd(e,t,n,r)>0)for(a=t;a<n;a+=r)o=pd(a,e[a],e[a+1],o);else for(a=n-r;a>=t;a-=r)o=pd(a,e[a],e[a+1],o);return o&&ad(o,o.next)&&(md(o),o=o.next),o}function au(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ad(n,n.next)||id(n.prev,n,n.next)===0)){if(md(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ou(e,t,n,r,i,a,o){if(!e)return;!o&&a&&gu(e,r,i,a);let s=e,c,l;for(;e.prev!==e.next;)if(c=e.prev,l=e.next,a?cu(e,r,i,a):su(e))t.push(c.i/n|0),t.push(e.i/n|0),t.push(l.i/n|0),md(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=lu(au(e),t,n),ou(e,t,n,r,i,a,2)):o===2&&uu(e,t,n,r,i,a):ou(au(e),t,n,r,i,a,1);break}}function su(e){let t=e.prev,n=e,r=e.next;if(id(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=i<a?i<o?i:o:a<o?a:o,d=s<c?s<l?s:l:c<l?c:l,f=i>a?i>o?i:o:a>o?a:o,p=s>c?s>l?s:l:c>l?c:l,m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&nd(i,s,a,c,o,l,m.x,m.y)&&id(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function cu(e,t,n,r){let i=e.prev,a=e,o=e.next;if(id(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=s<c?s<l?s:l:c<l?c:l,m=u<d?u<f?u:f:d<f?d:f,h=s>c?s>l?s:l:c>l?c:l,g=u>d?u>f?u:f:d>f?d:f,_=ed(p,m,t,n,r),v=ed(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&nd(s,u,c,d,l,f,y.x,y.y)&&id(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&nd(s,u,c,d,l,f,b.x,b.y)&&id(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&nd(s,u,c,d,l,f,y.x,y.y)&&id(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&nd(s,u,c,d,l,f,b.x,b.y)&&id(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function lu(e,t,n){let r=e;do{let i=r.prev,a=r.next.next;!ad(i,a)&&od(i,r,r.next,a)&&ud(i,a)&&ud(a,i)&&(t.push(i.i/n|0),t.push(r.i/n|0),t.push(a.i/n|0),md(r),md(r.next),r=e=a),r=r.next}while(r!==e);return au(r)}function uu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&rd(o,e)){let s=fd(o,e);o=au(o,o.next),s=au(s,s.next),ou(o,t,n,r,i,a,0),ou(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function du(e,t,n,r){let i=[],a,o,s,c,l;for(a=0,o=t.length;a<o;a++)s=t[a]*r,c=a<o-1?t[a+1]*r:e.length,(l=iu(e,s,c,r,!1))===l.next&&(l.steiner=!0),i.push(td(l));for(i.sort(fu),a=0;a<i.length;a++)n=pu(i[a],n);return n}function fu(e,t){return e.x-t.x}function pu(e,t){let n=mu(e,t);if(!n)return t;let r=fd(n,e);return au(r,r.next),au(n,n.next)}function mu(e,t){let n=t,r=-1/0,i,a=e.x,o=e.y;do{if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){let e=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=a&&e>r&&(r=e,i=n.x<n.next.x?n:n.next,e===a))return i}n=n.next}while(n!==t);if(!i)return null;let s=i,c=i.x,l=i.y,u=1/0,d;n=i;do a>=n.x&&n.x>=c&&a!==n.x&&nd(o<l?a:r,o,c,l,o<l?r:a,o,n.x,n.y)&&(d=Math.abs(o-n.y)/(a-n.x),ud(n,e)&&(d<u||d===u&&(n.x>i.x||n.x===i.x&&hu(i,n)))&&(i=n,u=d)),n=n.next;while(n!==s);return i}function hu(e,t){return id(e.prev,e,t.prev)<0&&id(t.next,e,e.next)<0}function gu(e,t,n,r){let i=e;do i.z===0&&(i.z=ed(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,_u(i)}function _u(e){let t,n,r,i,a,o,s,c,l=1;do{for(n=e,a=e=null,o=0;n;){for(o++,r=n,t=s=0;t<l&&(s++,r=r.nextZ);t++);for(c=l;s>0||c>0&&r;)s!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,s--):(i=r,r=r.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;n=r}a.nextZ=null,l*=2}while(o>1);return e}function ed(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function td(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function nd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function rd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ld(e,t)&&(ud(e,t)&&ud(t,e)&&dd(e,t)&&(id(e.prev,e,t.prev)||id(e,t.prev,t))||ad(e,t)&&id(e.prev,e,e.next)>0&&id(t.prev,t,t.next)>0)}function id(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ad(e,t){return e.x===t.x&&e.y===t.y}function od(e,t,n,r){let i=cd(id(e,t,n)),a=cd(id(e,t,r)),o=cd(id(n,r,e)),s=cd(id(n,r,t));return!!(i!==a&&o!==s||i===0&&sd(e,n,t)||a===0&&sd(e,r,t)||o===0&&sd(n,e,r)||s===0&&sd(n,t,r))}function sd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function cd(e){return e>0?1:e<0?-1:0}function ld(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&od(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ud(e,t){return id(e.prev,e,e.next)<0?id(e,t,e.next)>=0&&id(e,e.prev,t)>=0:id(e,t,e.prev)<0||id(e,e.next,t)<0}function dd(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function fd(e,t){let n=new hd(e.i,e.x,e.y),r=new hd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function pd(e,t,n,r){let i=new hd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function md(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function hd(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function gd(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var _d=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ef(e),tf(n,e);let a=e.length;t.forEach(ef);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,tf(n,t[e]);let o=ru.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ef(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function tf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var nf=class e extends ha{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new j,p=new y;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new M(s,3)),this.setAttribute(`normal`,new M(c,3)),this.setAttribute(`uv`,new M(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},rf=class e extends ha{constructor(e=new nu([new y(0,.5),new y(-.5,-.5),new y(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new M(r,3)),this.setAttribute(`normal`,new M(i,3)),this.setAttribute(`uv`,new M(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;_d.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];_d.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=_d.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return af(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function af(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var of=class e extends ha{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new j,d=new j,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new M(p,3)),this.setAttribute(`normal`,new M(m,3)),this.setAttribute(`uv`,new M(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},sf=class e extends ha{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new j,u=new j,d=new j;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new M(o,3)),this.setAttribute(`normal`,new M(s,3)),this.setAttribute(`uv`,new M(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},cf=class extends _i{static get type(){return`MeshStandardMaterial`}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:``},this.color=new mi(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function lf(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function uf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var df=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},ff=class extends df{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:i=e,o=2*t-n;break;case 2402:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,s=2*n-t;break;case 2402:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},pf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},mf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=lf(t,this.TimeBufferType),this.values=lf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lf(e.times,Array),values:lf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ff(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case k:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return k;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&uf(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};hf.prototype.TimeBufferType=Float32Array,hf.prototype.ValueBufferType=Float32Array,hf.prototype.DefaultInterpolation=2301;var gf=class extends hf{constructor(e,t,n){super(e,t,n)}};gf.prototype.ValueTypeName=`bool`,gf.prototype.ValueBufferType=Array,gf.prototype.DefaultInterpolation=k,gf.prototype.InterpolantFactoryMethodLinear=void 0,gf.prototype.InterpolantFactoryMethodSmooth=void 0;var _f=class extends hf{};_f.prototype.ValueTypeName=`color`;var ep=class extends hf{};ep.prototype.ValueTypeName=`number`;var tp=class extends df{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)le.slerpFlat(i,0,a,c-o,a,c,s);return i}},np=class extends hf{InterpolantFactoryMethodLinear(e){return new tp(this.times,this.values,this.getValueSize(),e)}};np.prototype.ValueTypeName=`quaternion`,np.prototype.InterpolantFactoryMethodSmooth=void 0;var rp=class extends hf{constructor(e,t,n){super(e,t,n)}};rp.prototype.ValueTypeName=`string`,rp.prototype.ValueBufferType=Array,rp.prototype.DefaultInterpolation=k,rp.prototype.InterpolantFactoryMethodLinear=void 0,rp.prototype.InterpolantFactoryMethodSmooth=void 0;var ip=class extends hf{};ip.prototype.ValueTypeName=`vector`;let ap=/* @__PURE__ */ RegExp(`[\\[\\]\\.:\\/]`,`g`),op=/* @__PURE__ */ RegExp(`^((?:[^\\[\\]\\.:\\/]+[\\/:])*)([^\\[\\]:\\/]+)?(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`),sp=[`material`,`materials`,`bones`,`map`];var cp=class{constructor(e,t,n){let r=n||lp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ap,``)}static parseTrackName(e){let t=op.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);sp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate===void 0?t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate):s=this.Versioning.NeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lp.Composite=cp,lp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lp.prototype.GetterByBindingType=[lp.prototype._getValue_direct,lp.prototype._getValue_array,lp.prototype._getValue_arrayElement,lp.prototype._getValue_toArray],lp.prototype.SetterByBindingTypeAndVersioning=[[lp.prototype._setValue_direct,lp.prototype._setValue_direct_setNeedsUpdate,lp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lp.prototype._setValue_array,lp.prototype._setValue_array_setNeedsUpdate,lp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lp.prototype._setValue_arrayElement,lp.prototype._setValue_arrayElement_setNeedsUpdate,lp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lp.prototype._setValue_fromArray,lp.prototype._setValue_fromArray_setNeedsUpdate,lp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`170`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`170`);let up=[`hipL`,`hipR`,`kneeL`,`kneeR`,`ankleL`,`ankleR`,`shLx`,`shRx`,`shLz`,`shRz`,`elL`,`elR`,`spine`,`spineTwist`,`pelvisY`],dp=[[.438,.467,.887,.239,.979,.289,.526,.89,.744,.346,.129,.868,.984,.153,.713],[.281,.535,.975,.199,1,.304,.628,.821,.669,.444,.217,.804,.945,.216,.87],[.144,.6,1,.161,.952,.318,.708,.738,.587,.537,.321,.733,.844,.286,.973],[.047,.658,.96,.136,.82,.332,.768,.643,.502,.624,.436,.656,.698,.362,1],[0,.708,.865,.127,.63,.346,.813,.539,.417,.701,.551,.573,.531,.442,.945],[.003,.752,.726,.127,.427,.358,.846,.431,.334,.768,.658,.487,.364,.525,.824],[.053,.798,.55,.126,.249,.368,.872,.324,.257,.825,.752,.399,.219,.612,.658],[.139,.854,.347,.108,.117,.376,.894,.221,.189,.872,.83,.31,.12,.701,.47],[.234,.933,.152,.053,.034,.382,.914,.127,.133,.909,.891,.223,.074,.793,.287],[.283,1,.063,.002,0,.39,.932,.05,.09,.936,.938,.141,.078,.883,.13],[.272,.992,.121,.049,.02,.422,.95,.003,.066,.952,.972,.072,.145,.959,.027],[.259,.929,.214,.178,.085,.497,.965,.006,.069,.951,.992,.025,.283,1,0],[.279,.863,.259,.317,.161,.604,.971,.061,.102,.933,.999,.002,.47,.999,.054],[.324,.8,.263,.454,.21,.72,.962,.163,.162,.897,.986,.003,.671,.963,.176],[.388,.715,.235,.601,.227,.828,.937,.294,.243,.845,.948,.028,.849,.902,.342],[.469,.59,.178,.754,.229,.917,.894,.432,.335,.779,.889,.08,.966,.828,.529],[.558,.437,.104,.888,.233,.979,.833,.556,.43,.705,.818,.155,1,.747,.713],[.643,.281,.035,.974,.245,1,.755,.658,.524,.621,.739,.249,.95,.664,.87],[.705,.145,0,.999,.267,.952,.665,.737,.612,.532,.656,.354,.832,.58,.973],[.734,.05,.017,.96,.297,.82,.564,.795,.694,.44,.57,.464,.667,.497,1],[.741,.002,.074,.865,.332,.63,.458,.838,.766,.348,.484,.572,.48,.415,.946],[.741,.004,.141,.725,.368,.427,.352,.869,.83,.26,.398,.672,.294,.337,.824],[.749,.053,.198,.547,.403,.249,.25,.893,.885,.181,.316,.759,.136,.262,.658],[.771,.139,.231,.341,.432,.117,.158,.913,.93,.112,.238,.833,.031,.192,.471],[.814,.235,.232,.145,.453,.034,.083,.932,.964,.058,.168,.892,0,.128,.287],[.863,.283,.214,.061,.465,0,.028,.953,.989,.02,.106,.938,.045,.073,.131],[.888,.269,.21,.125,.481,.022,0,.974,1,0,.055,.971,.156,.03,.027],[.894,.251,.233,.226,.518,.091,.008,.991,.995,.003,.019,.992,.314,.004,0],[.879,.262,.3,.281,.589,.174,.058,1,.972,.032,0,1,.499,0,.055],[.826,.296,.424,.301,.696,.232,.15,.996,.932,.086,0,.992,.684,.017,.176],[.728,.344,.587,.297,.815,.261,.272,.978,.878,.161,.02,.966,.843,.05,.342],[.594,.402,.752,.274,.915,.275,.403,.942,.814,.25,.063,.923,.949,.096,.53]],fp=[[.513,.216,.857,.626,.983,.365,.134,.768,.432,.367,.006,.949,.042,.223,.065],[.282,.296,.985,.695,.921,.436,.301,.667,.648,.425,.004,.895,0,.37,0],[.122,.445,1,.631,.799,.497,.492,.564,.81,.422,.002,.826,.049,.509,.07],[.04,.619,.938,.486,.648,.564,.652,.469,.907,.389,0,.746,.14,.625,.244],[.012,.759,.842,.368,.501,.677,.765,.386,.956,.338,.004,.66,.238,.719,.457],[.012,.852,.735,.287,.373,.806,.839,.313,.968,.277,.028,.569,.333,.796,.663],[.024,.92,.632,.203,.263,.876,.888,.251,.954,.213,.09,.476,.419,.858,.834],[.039,.969,.544,.132,.172,.882,.923,.199,.921,.153,.195,.385,.492,.906,.949],[.056,.991,.474,.109,.104,.875,.946,.156,.876,.101,.336,.297,.552,.943,1],[.083,.989,.406,.135,.057,.889,.962,.121,.819,.06,.494,.217,.599,.968,.994],[.13,.987,.32,.179,.027,.918,.972,.092,.754,.03,.653,.148,.635,.985,.95],[.198,.991,.201,.221,.009,.948,.977,.071,.686,.011,.796,.091,.661,.995,.874],[.276,.999,.063,.263,0,.974,.979,.055,.625,0,.904,.05,.678,1,.762],[.321,1,0,.314,.018,.991,.977,.048,.593,0,.957,.025,.677,.999,.612],[.287,.973,.141,.395,.115,.998,.961,.052,.6,.026,.963,.014,.626,.979,.427],[.218,.891,.422,.527,.26,1,.916,.077,.634,.105,.945,.011,.485,.925,.229],[.213,.742,.63,.699,.365,1,.835,.142,.665,.248,.909,.008,.278,.827,.065],[.296,.528,.695,.863,.436,.972,.728,.267,.66,.434,.856,.006,.125,.699,0],[.445,.289,.63,.948,.497,.861,.619,.444,.631,.621,.79,.003,.136,.562,.071],[.62,.102,.486,.923,.564,.676,.525,.629,.609,.777,.714,.001,.305,.434,.244],[.759,.014,.369,.822,.677,.486,.452,.779,.601,.893,.631,.004,.545,.324,.457],[.851,0,.288,.702,.806,.337,.39,.884,.593,.97,.544,.028,.775,.235,.663],[.92,.018,.204,.598,.876,.23,.329,.95,.569,1,.455,.09,.936,.163,.834],[.969,.038,.133,.523,.882,.154,.266,.986,.516,.958,.367,.195,1,.107,.95],[.99,.055,.11,.472,.875,.102,.204,1,.44,.825,.283,.335,.978,.065,1],[.989,.08,.136,.418,.889,.064,.146,1,.356,.624,.206,.494,.903,.036,.994],[.987,.121,.179,.342,.918,.037,.097,.99,.276,.417,.14,.653,.801,.017,.95],[.991,.182,.221,.237,.948,.017,.056,.974,.204,.254,.085,.796,.685,.006,.874],[.999,.252,.262,.111,.974,.005,.024,.955,.143,.144,.045,.908,.566,0,.762],[.992,.303,.322,.035,.991,.02,.002,.933,.104,.092,.022,.977,.449,.002,.611],[.923,.284,.443,.147,.998,.115,0,.902,.119,.124,.011,1,.32,.029,.427],[.754,.223,.644,.414,.999,.26,.035,.849,.231,.242,.008,.987,.171,.101,.229]],pp=new class{kind;items=/* @__PURE__ */ new Map;constructor(e){this.kind=e}register(e,t){if(this.items.has(e))throw Error(`${this.kind} '${e}' is already registered`);return this.items.set(e,t),t}registerAll(e,t){for(let n of e)this.register(t(n),n)}has(e){return this.items.has(e)}get(e){return this.items.get(e)}require(e){let t=this.items.get(e);if(t===void 0)throw Error(`No ${this.kind} '${e}'`);return t}ids(){return[...this.items.keys()]}all(){return[...this.items.values()]}get size(){return this.items.size}}(`material feature`);function mp(e){return pp.register(e.id,e),e}let hp=/* @__PURE__ */ new WeakMap;function gp(e,t,n){let r=pp.require(t),i=hp.get(e);i||hp.set(e,i=[]),i.push({id:t,params:n});let a=e.onBeforeCompile===_i.prototype.onBeforeCompile,o=e.onBeforeCompile,s=e.customProgramCacheKey.bind(e);e.onBeforeCompile=(t,i)=>{a||o.call(e,t,i),r.glsl(t,n)};let c=`${t}:${r.key(n)}`;return e.customProgramCacheKey=()=>`${a?``:s()}|${c}`,e.needsUpdate=!0,e}function _p(e,t){let n=e.positionView,r=e.normalView.mul(e.faceDirection),i=e.dFdx(n),a=e.dFdy(n),o=e.cross(a,r),s=e.cross(r,i),c=e.dot(i,o),l=e.sign(c).mul(e.dFdx(t).mul(o).add(e.dFdy(t).mul(s)));return e.abs(c).mul(r).sub(l).normalize()}let em=/* @__PURE__ */ new WeakMap;function tm(e,t){return em.set(e,t),e}function nm(e,t){return Math.acos(Math.max(-1,1-e/(2*t)))}var rm=class{layers=[];ran=[];base;constructor(e){this.base=e}add(e){if(this.layers.some(t=>t.name===e.name))throw Error(`pose graph: layer '${e.name}' added twice`);return this.layers.push(e),this}evaluate(e){let t=this.base();this.ran.length=0;for(let n of this.layers)(!n.when||n.when(e))&&(n.apply(t,e),this.ran.push(n.name));return t}};function im(e,t,n,r){for(let i of n)e[i]+=(t[i]-e[i])*r}function am(e,t){return 1-Math.exp(-t*e)}var om=class{length;name;keys;loop;constructor(e,t,n=!1){if(this.name=e,this.keys=t,this.loop=n,!t.length)throw Error(`pose clip '${e}': no keys`);for(let n=1;n<t.length;n++)if(t[n].t<=t[n-1].t)throw Error(`pose clip '${e}': keys out of order`);this.length=t[t.length-1].t}joints(){let e=/* @__PURE__ */ new Set;for(let t of this.keys)for(let n of Object.keys(t.pose))e.add(n);return[...e]}sample(e,t,n=1){let r=this.keys,i=e;this.loop&&this.length>0&&(i=(e%this.length+this.length)%this.length);let a=0;for(;a<r.length-1&&r[a+1].t<=i;)a++;let o=r[a],s=r[Math.min(a+1,r.length-1)],c=s.t-o.t,l=c>0?Math.min(1,Math.max(0,(i-o.t)/c)):0,u=l*l*(3-2*l);for(let e of this.joints()){let a=o.pose[e]??t[e],c=s.pose[e]??a,l=i<=r[0].t?r[0].pose[e]??t[e]:a+(c-a)*u;t[e]+=(l-t[e])*n}return t}};function sm(e,t,n){let r=e*374761393+t*668265263+n*0x7fffffff|0;return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296}function cm(e,t,n,r){let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=o*o*(3-2*o),l=s*s*(3-2*s),u=e=>(e%n+n)%n,d=sm(u(i),u(a),r),f=sm(u(i+1),u(a),r),p=sm(u(i),u(a+1),r),m=sm(u(i+1),u(a+1),r);return d+(f-d)*c+(p-d)*l+(d-f-p+m)*c*l}function I(e,t,n,r,i=1){let a=0,o=.5,s=0,c=n;for(let n=0;n<r;n++)a+=cm(e*c,t*c,c,i+n*17)*o,s+=o,o*=.5,c*=2;return a/s}function lm(e,t,n=!0){let r=document.createElement(`canvas`);r.width=r.height=e;let i=r.getContext(`2d`,{willReadFrequently:!0}),a=i.createImageData(e,e);for(let n=0;n<e;n++)for(let r=0;r<e;r++){let[i,o,s]=t(r/e,n/e),c=(n*e+r)*4;a.data[c]=i,a.data[c+1]=o,a.data[c+2]=s,a.data[c+3]=255}return i.putImageData(a,0,0),um(r,n)}function um(e,t){let n=new rc(e);return n.wrapS=n.wrapT=1e3,n.colorSpace=t?i:``,n.anisotropy=8,n.generateMipmaps=!0,n.minFilter=D,n}let dm=e=>{let t=Math.max(0,Math.min(255,Math.round(e*255)));return[t,t,t]},fm=/* @__PURE__ */ new Map;function pm(e,t){let n=fm.get(e);return n||(n=t(),fm.set(e,n)),n}function mm(e){return pm(`detail:${e}`,()=>{switch(e){case`wood`:return lm(256,(e,t)=>{let n=I(e,t,4,3,3)*.6,r=Math.sin((e*34+n*6)*Math.PI)*.5+.5,i=I(+e,t,64,2,5),a=I(e,t*.25,16,3,9);return dm(.36+r*.16+i*.14+a*.22)});case`plank`:return lm(256,(e,t)=>{let n=Math.floor(e*4),r=e*4-n,i=r<.035||r>.965?.12:1,a=sm(n,0,7),o=Math.abs((t+a)%1-.5)<.006?.3:1,s=Math.sin((r*18+I(e,t,4,3,n+1)*5)*Math.PI)*.5+.5,c=.8+sm(n,1,3)*.35;return dm((.3+s*.12+I(e,t,32,3,11)*.2)*c*i*o+.08)});case`plaster`:return lm(256,(e,t)=>{let n=I(e,t,3,4,21),r=I(e,t,48,2,22);return dm(.42+n*.18+r*.08)});case`stone`:return lm(256,(e,t)=>{let n=Math.floor(t*5),r=t*5-n,i=n%2*.5+sm(n,2,4)*.2,a=(e+i/3)*3%1,o=Math.floor((e+i/3)*3),s=Math.min(r,1-r,a*1.6,(1-a)*1.6),c=s<.06?.25:1,l=.75+sm(o,n,8)*.3,u=I(e,t,24,3,31),d=s<.14?.85+s:1;return dm((.28+u*.3)*l*c*d+.1)});case`fieldstone`:return hm();case`fabric`:return lm(128,(e,t)=>{let n=Math.sin(e*128*Math.PI)*.5+.5,r=Math.sin(t*128*Math.PI)*.5+.5,i=I(e,t,8,3,41);return dm(.4+n*r*.12+i*.2)});case`rock`:return lm(256,(e,t)=>{let n=I(e,t,4,4,111),r=I(e,t,32,2,114),i=sm(Math.floor(e*256),Math.floor(t*256),112),a=1-Math.abs(I(e,t,6,3,113)*2-1);return dm(.34+n*.24+r*.1+(i>.93?.1:i<.05?-.08:0)-(a>.965?.16:0))});case`soil`:return lm(256,(e,t)=>dm(.3+I(e,t,8,5,51)*.35+(sm(Math.floor(e*256),Math.floor(t*256),52)>.97?.15:0)));case`metal`:return lm(128,(e,t)=>dm(.4+I(e,t,6,4,61)*.2+I(e,t,64,2,62)*.1));case`thatch`:return lm(256,(e,t)=>{let n=Math.sin((e*90+I(e,t,6,2,71)*12)*Math.PI)*.5+.5,r=Math.sin(t*12*Math.PI)*.5+.5;return dm(.28+n*.22+r*.1+I(e,t,16,3,72)*.2)});case`straw`:return lm(128,(e,t)=>dm(.35+(Math.sin((e*60+t*8)*Math.PI)*.5+.5)*.2+I(e,t,16,3,81)*.2));case`skin`:return lm(128,(e,t)=>dm(.46+I(e,t,16,3,91)*.08));case`hair`:return lm(128,(e,t)=>dm(.3+(Math.sin((e*70+I(e,t,4,2,95)*6)*Math.PI)*.5+.5)*.3+I(e,t,32,2,96)*.15));case`leather`:return lm(128,(e,t)=>dm(.36+I(e,t,12,4,101)*.26));case`ceramic`:return lm(128,(e,t)=>dm(.44+I(e,t,5,3,111)*.12))}})}function hm(){let e=[];for(let t=0;t<7;t++)for(let n=0;n<7;n++)e.push([(n+.15+sm(n,t,141)*.7)/7,(t+.15+sm(n,t,142)*.7)/7]);return lm(256,(t,n)=>{let r=9,i=9,a=0,o=Math.floor(t*7),s=Math.floor(n*7);for(let c=-2;c<=2;c++)for(let l=-2;l<=2;l++){let u=o+l,d=s+c,f=(u%7+7)%7,p=(d%7+7)%7,m=e[p*7+f],h=m[0]+Math.floor(u/7),g=m[1]+Math.floor(d/7),_=Math.hypot((t-h)*.85,n-g);_<r?(i=r,r=_,a=p*7+f):_<i&&(i=_)}let c=(i-r)*7;if(c<.09)return dm(.16+I(t,n,32,2,143)*.1);let l=Math.min(1,(c-.09)/.35),u=.42+sm(a,3,144)*.2;return dm((u+I(t,n,24,3,145)*.18)*(.72+.28*Math.sqrt(l)))})}let gm={wood:{scale:1.1,strength:.55,bump:.012},plank:{scale:.55,strength:.7,bump:.02},plaster:{scale:.45,strength:.4,bump:.01},plasterBrick:{scale:.11,strength:.9,bump:.02},stone:{scale:.7,strength:.75,bump:.035},fieldstone:{scale:.55,strength:.9,bump:.05},fabric:{scale:7,strength:.35,bump:.004},soil:{scale:.6,strength:.6,bump:.02},metal:{scale:2,strength:.45,bump:.006},thatch:{scale:.7,strength:.75,bump:.05},straw:{scale:2.5,strength:.55,bump:.01},skin:{scale:5,strength:.18,bump:0},hair:{scale:10,strength:.6,bump:.004},leather:{scale:4,strength:.45,bump:.005},ceramic:{scale:3,strength:.3,bump:.003},rock:{scale:1.2,strength:.65,bump:.03}},_m=null;function eh(){if(_m)return _m;let e=1024,t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`,{willReadFrequently:!0}),r=mm(`plaster`).image;for(let t=0;t<2;t++)for(let i=0;i<2;i++)n.drawImage(r,i*e/2,t*e/2,e/2,e/2);n.globalCompositeOperation=`multiply`,n.fillStyle=`rgb(255,255,247)`,n.fillRect(0,0,e,e),n.globalCompositeOperation=`source-over`;let i=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)},a=[[.2,.68,.075],[.71,.27,.06],[.58,.8,.045],[.33,.22,.035],[.86,.58,.03],[.1,.36,.018],[.47,.5,.014],[.79,.88,.02]],o=(t,n,r,a)=>{let o=new Path2D,s=[i(t,n),i(n,t),i(t+1,n),i(t,n+1)].map(e=>e*Math.PI*2),c=1.2+i(t*3,n)*.5;for(let i=0;i<=120;i++){let l=i/120*Math.PI*2,u=1+Math.sin(l*2+s[0])*.17+Math.sin(l*3+s[1])*.12+Math.sin(l*7+s[2])*.06+Math.sin(l*13+s[3])*.035,d=r*a*u,f=(t+Math.cos(l)*d)*e,p=(n+Math.sin(l)*d/c)*e;i===0?o.moveTo(f,p):o.lineTo(f,p)}return o.closePath(),o},s=e/56;for(let[t,r,c]of a){let a=o(t,r,c,1);n.save(),n.clip(a),n.fillStyle=`rgb(117,107,97)`,n.fillRect(0,0,e,e);let l=Math.floor((r-c)*128)-2,u=Math.ceil((r+c)*128)+2;for(let e=Math.max(0,l);e<Math.min(128,u);e++){let r=e%2*.5;for(let a=Math.floor((t-c*1.5)*56)-1;a<(t+c*1.5)*56+1;a++){let t=.8+i(a,e)*.35;n.fillStyle=`rgb(${Math.round(143*t)},${Math.round(97*t)},${Math.round(77*t)})`,n.fillRect((a-r+.07)*s,(e+.16)*8,s*.93,6.72)}}let d=new Path2D;d.addPath(a),d.addPath(o(t,r,c,.82)),n.fillStyle=`rgba(0,0,0,0.2)`,n.fill(d,`evenodd`),n.restore()}let c=new rc(t);return c.wrapS=c.wrapT=1e3,c.colorSpace=``,c.anisotropy=8,_m=c,c}mp({id:`detail`,key:e=>e.world?`w`:`o`,glsl(e,t){let n=t.world;Object.assign(e.uniforms,{tDetail:{value:t.tex},uDScale:{value:t.scale},uDStrength:{value:t.strength},uDBump:{value:t.bump}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vDPos;
varying vec3 vDNrm;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vec4 dPos = vec4(transformed, 1.0);
        vec3 dNrm = objectNormal;
        ${n?`#ifdef USE_INSTANCING
          dPos = instanceMatrix * dPos;
          dNrm = mat3(instanceMatrix) * dNrm;
        #endif
        dPos = modelMatrix * dPos;
        dNrm = mat3(modelMatrix) * dNrm;`:``}
        vDPos = dPos.xyz;
        vDNrm = normalize(dNrm);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2D tDetail;
        uniform float uDScale;
        uniform float uDStrength;
        uniform float uDBump;
        varying vec3 vDPos;
        varying vec3 vDNrm;
        vec3 detailSample() {
          vec3 w = pow(abs(normalize(vDNrm)), vec3(4.0));
          w /= (w.x + w.y + w.z + 1e-5);
          vec3 p = vDPos * uDScale;
          return texture2D(tDetail, p.zy).rgb * w.x + texture2D(tDetail, p.xz).rgb * w.y + texture2D(tDetail, p.xy).rgb * w.z;
        }
        vec3 detailBump(vec3 pos, vec3 n, float h) {
          vec3 sx = dFdx(pos);
          vec3 sy = dFdy(pos);
          vec3 r1 = cross(sy, n);
          vec3 r2 = cross(n, sx);
          float det = dot(sx, r1);
          vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
          return normalize(abs(det) * n - grad);
        }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 dTex = detailSample();
        float dLum = dot(dTex, vec3(0.333));
        diffuseColor.rgb *= mix(vec3(1.0), dTex * 2.0, uDStrength);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor + (0.5 - dLum) * uDStrength * 0.5, 0.05, 1.0);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        if (uDBump > 0.0) normal = detailBump(-vViewPosition, normal, dLum * uDBump);`)},tslDiffuse(e,t){let n=th(e,t);return r=>t.vec4(r.rgb.mul(t.mix(t.vec3(1),n.tex.mul(2),t.float(e.strength))),r.a)},tsl(e,t,n){let r=th(t,n);e.roughnessNode=n.clamp(n.materialRoughness.add(n.float(.5).sub(r.lum).mul(t.strength*.5)),.05,1),t.bump>0&&(e.normalNode=_p(n,r.lum.mul(t.bump)))}});function th(e,t){let n=(e.world?t.positionWorld:t.positionLocal).mul(e.scale),r=t.pow(t.abs((e.world?t.normalWorld:t.normalLocal).normalize()),t.vec3(4)),i=r.div(r.x.add(r.y).add(r.z).add(1e-5)),a=e.tex,o=t.texture(a,n.zy).rgb.mul(i.x).add(t.texture(a,n.xz).rgb.mul(i.y)).add(t.texture(a,n.xy).rgb.mul(i.z));return{tex:o,lum:t.dot(o,t.vec3(.333))}}function nh(e,t){let n=gm[t.kind];return gp(e,`detail`,{tex:t.kind===`plasterBrick`?eh():mm(t.kind),scale:t.scale??n.scale,strength:t.strength??n.strength,bump:t.bump??n.bump,world:(t.space??`world`)===`world`}),e}let rh={oak:`#8a5a34`,lightOak:`#b07c4c`,darkOak:`#4a2f1f`,timber:`#3d2718`,plaster:`#eadfc4`,stone:`#a39a8d`,darkStone:`#6f675d`,iron:`#39373a`,straw:`#d9bb6c`,thatch:`#a8844a`,linen:`#efe6d2`,wool:`#6f4a8a`,soil:`#5b3d27`,leaf:`#5d8a3a`,ember:`#ff8a2a`,water:`#6f9fb0`,ceramic:`#b6734a`,cheese:`#e8c35a`,bread:`#c58b45`},ih=/* @__PURE__ */ new Map;function ah(e,t={}){let n=`${e}|${t.rough??.85}|${t.metal??0}|${t.emissive??``}|${t.emissiveIntensity??1}|${t.transparent??1}|${t.flat??!1}|${JSON.stringify(t.detail??``)}`,r=ih.get(n);return r||(r=new cf({color:e,roughness:t.rough??.85,metalness:t.metal??0,flatShading:t.flat??!1}),t.emissive&&(r.emissive=new mi(t.emissive),r.emissiveIntensity=t.emissiveIntensity??1),t.transparent!==void 0&&t.transparent<1&&(r.transparent=!0,r.opacity=t.transparent,r.depthWrite=!1),t.detail&&nh(r,typeof t.detail==`string`?{kind:t.detail}:t.detail),ih.set(n,r)),r}let oh=new Set([{id:`smock`,label:`Field Smock`,for:`any`,minTier:0},{id:`tunic`,label:`Tunic & Hose`,for:`any`,minTier:0},{id:`apron_dress`,label:`Kirtle & Apron`,for:`any`,minTier:0},{id:`kirtle`,label:`Laced Kirtle`,for:`any`,minTier:1},{id:`doublet`,label:`Buttoned Doublet`,for:`any`,minTier:3},{id:`cotehardie`,label:`Cotehardie`,for:`any`,minTier:3},{id:`robe`,label:`Long Robe`,for:`any`,minTier:2},{id:`surcoat`,label:`Furred Surcoat`,for:`any`,minTier:6},{id:`gown`,label:`Houppelande Gown`,for:`any`,minTier:6},{id:`riding_coat`,label:`Tailored Riding Coat`,for:`any`,minTier:3},{id:`court_dress`,label:`Pleated Court Dress`,for:`any`,minTier:6},{id:`mail`,label:`Mail Hauberk & Surcoat`,for:`any`,minTier:1},{id:`sailor`,label:`Sailor's Shirt & Slops`,for:`any`,minTier:0},{id:`mage_robe`,label:`Mage's Robe`,for:`any`,minTier:1},{id:`plate`,label:`Full Plate Harness`,for:`any`,minTier:6},{id:`hooded_tunic`,label:`Child's Hooded Tunic`,for:`any`,minTier:0,young:!0},{id:`square_gown`,label:`Child's Square-Neck Gown`,for:`any`,minTier:0,young:!0},{id:`nightshirt`,label:`Linen Nightshirt`,for:`any`,minTier:0,only:`sleep`},{id:`bathing_shift`,label:`Bathing Shift`,for:`any`,minTier:0,only:`swim`}].filter(e=>e.young).map(e=>e.id));function sh(e,t,n){if(e===`nightshirt`||e===`bathing_shift`)return e;let r=oh.has(e);return n===`child`||n===`infant`?r?e:t===`female`?`square_gown`:`hooded_tunic`:r?dh(t):e}let ch=[`faceWidth`,`faceLength`,`cheekbones`,`eyeSpacing`,`eyeSize`,`eyeShape`,`mouthWidth`,`lipFullness`,`browShape`],lh=[`jawAngle`,`chin`,`chinWidth`,`upperLip`,`mouthCorners`,`mouthHeight`,`noseWidth`,`noseBridge`,`noseTip`,`cheekFullness`,`cheekboneHeight`,`forehead`];function uh(e){let t=`${e.sex}|${e.skin}|${e.height}|${e.build}|${e.jaw??``}|${e.nose??``}`,n=0x811c9dc5;for(let e of t)n=Math.imul(n^e.charCodeAt(0),16777619);return Object.fromEntries(ch.map(t=>{n=Math.imul(n^n>>>16,0x85ebca6b);let r=e[t];return[t,Number.isFinite(r)?Math.max(0,Math.min(1,r)):.25+(n>>>0)/4294967296*.5]}))}function dh(e,t=2){return t>=6?e===`male`?`surcoat`:`gown`:t>=3?e===`male`?`doublet`:`cotehardie`:t<=0?e===`male`?`smock`:`apron_dress`:e===`male`?`tunic`:`kirtle`}function fh(e){return{...e,...uh(e),...Object.fromEntries(lh.map(t=>[t,Number.isFinite(e[t])?Math.max(0,Math.min(1,e[t])):.5])),beardStyle:e.beardStyle??(e.beard?`short`:`none`),outfit:e.outfit??dh(e.sex),headwear:e.headwear??`none`,accent:e.accent??e.legs,cloak:e.cloak??null,eyes:e.eyes??`#3a2a1e`,jaw:e.jaw??(e.sex===`male`?.6:.35),nose:e.nose??.5,freckles:e.freckles??!1,scar:e.scar??!1,greying:Number.isFinite(e.greying)?Math.max(0,Math.min(1,e.greying)):0,beardColour:e.beardColour??null,clothPattern:e.clothPattern??`plain`}}function ph(e){let t=e.replace(`#`,``),n=parseInt(t.length===3?t.split(``).map(e=>e+e).join(``):t,16);return[n>>16&255,n>>8&255,n&255]}function mh([e,t,n]){let r=e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function hh(e,t,n){let r=ph(e),i=ph(t);return mh([r[0]+(i[0]-r[0])*n,r[1]+(i[1]-r[1])*n,r[2]+(i[2]-r[2])*n])}function gh(e,t){return hh(e,`#cfcac2`,t)}let L={wool:0,linen:1,velvet:2,leather:3,fur:4,straw:5,embroidery:6,charge:7,mail:8,parti:9,striped:10};var _h=class{pos=[];nrm=[];col=[];col2=[];uv=[];kind=[];si=[];sw=[];idx=[];get vertexCount(){return this.pos.length/3}get triangleCount(){return this.idx.length/3}toGeometry(e,t=!1){let n=new ha;return n.setAttribute(`position`,new M(this.pos,3)),n.setAttribute(`normal`,new M(this.nrm,3)),n.setAttribute(`color`,new M(this.col,3)),n.setAttribute(`uv`,new M(this.uv,2)),e&&n.setAttribute(`aKind`,new M(this.kind,1)),(e||t)&&n.setAttribute(`aCol2`,new M(this.col2,3)),n.setAttribute(`skinIndex`,new oa(this.si,4)),n.setAttribute(`skinWeight`,new M(this.sw,4)),n.setIndex(this.vertexCount>65535?new sa(this.idx,1):new oa(this.idx,1)),n}};let eg=/* @__PURE__ */ new Int32Array(16),tg=/* @__PURE__ */ new Float64Array(16);function ng(e,t,n,r,i,a,o,s){let c=e.vertexCount,l=[];for(let e=0;e<t.length;e+=3)l.push(r(new j(t[e],t[e+1],t[e+2])));let u=new ha;u.setAttribute(`position`,new M(l.flatMap(e=>[e.x,e.y,e.z]),3)),u.setIndex([...n]),u.computeVertexNormals();let d=u.getAttribute(`normal`),f=l.map((e,t)=>new j(d.getX(t),d.getY(t),d.getZ(t)));u.dispose();let p=l.map((e,t)=>({p:e,n:f[t],at:e})),m=[...n];if(o){let e=l.map(e=>o(e)),t=/* @__PURE__ */ new Map,r=(n,r)=>{let i=`${n}>${r}`,a=t.get(i);if(a!==void 0)return a;let o=e[n]/(e[n]-e[r]),s=l[n].clone().lerp(l[r],o),c=f[n].clone().lerp(f[r],o).normalize();return p.push({p:s,n:c,at:s.clone().lerp(l[n],.05)}),t.set(i,p.length-1),p.length-1},i=[];for(let t=0;t<n.length;t+=3){let[a,o,s]=[n[t],n[t+1],n[t+2]],c=e[a]>=0,l=e[o]>=0,u=e[s]>=0;if(c===l&&l===u){i.push(a,o,s);continue}l!==c&&l!==u?[a,o,s]=[o,s,a]:u!==c&&u!==l&&([a,o,s]=[s,a,o]),i.push(a,r(a,o),r(a,s));let d=r(o,a),f=r(s,a);i.push(d,o,s,d,s,f)}m=i}for(let t of p){e.pos.push(t.p.x,t.p.y,t.p.z),e.nrm.push(t.n.x,t.n.y,t.n.z);let n=i(t.at),r=n.c2??n.c;e.col.push(n.c.r,n.c.g,n.c.b),e.col2.push(r.r,r.g,r.b),e.kind.push(n.kind??L.wool);let o=s?s(t.at):[Math.atan2(t.p.x,t.p.z)/(Math.PI*2)*4,t.p.y*4];e.uv.push(o[0],o[1]),rg(e,a(t.p))}for(let t of m)e.idx.push(c+t)}function rg(e,t){let n=0;for(let e=0;e<t.length;e+=2){let r=t[e+1];if(!(r>1e-4))continue;let i=0;for(;i<n&&eg[i]!==t[e];)i++;i<n?tg[i]+=r:n<16&&(eg[n]=t[e],tg[n]=r,n++)}let r=Math.min(4,n);for(let e=0;e<r;e++){let t=e;for(let r=e+1;r<n;r++)tg[r]>tg[t]&&(t=r);if(t!==e){let n=eg[e];eg[e]=eg[t],eg[t]=n;let r=tg[e];tg[e]=tg[t],tg[t]=r}}let i=0;for(let e=0;e<r;e++)i+=tg[e];i<=0&&(i=1);for(let t=0;t<4;t++)e.si.push(t<r?eg[t]:0),e.sw.push(t<r?tg[t]/i:+(t===0))}function ig(e){return e.map((t,n)=>n+1<e.length&&e[n+1]===t?t-1e-4:n>0&&e[n-1]===t?t+1e-4:t)}let ag=new j,og=1;function sg(e,t){let n=og;og=e;try{return t()}finally{og=n}}function cg(e,t){return og<=1||e.length<=5?e:e.filter((n,r)=>r%og===0||!t&&r===e.length-1||e[r-1]===n||e[r+1]===n)}function R(e,t){let n=cg(t.us,!!t.wrapU),r=cg(t.vs,!1),i=ig(n),a=ig(r),o=i.length,s=a.length,c=e.vertexCount,l=[];for(let n=0;n<s;n++)for(let r=0;r<o;r++){t.at(i[r],a[n],ag),l.push(ag.x,ag.y,ag.z);let o=t.paint(i[r],a[n],ag);e.pos.push(ag.x,ag.y,ag.z),e.col.push(o.c.r,o.c.g,o.c.b);let s=o.c2??o.c;e.col2.push(s.r,s.g,s.b),e.kind.push(o.kind??0);let c=t.uv?t.uv(i[r],a[n],ag):[0,0];e.uv.push(c[0],c[1]),rg(e,t.weights(ag,i[r],a[n]))}let u=t.wrapU?o:o-1,d=[];for(let e=0;e<s-1;e++)for(let n=0;n<u;n++){let r=(n+1)%o,i=e*o+n,a=e*o+r,s=(e+1)*o+n,c=(e+1)*o+r;t.flip?d.push(i,a,s,a,c,s):d.push(i,s,a,a,s,c)}let f=ug(l,d),p=(e,t)=>{let n=l[e*3]-l[t*3],r=l[e*3+1]-l[t*3+1],i=l[e*3+2]-l[t*3+2];if(!(n*n+r*r+i*i>1e-6))for(let n=0;n<3;n++){let r=f[e*3+n]+f[t*3+n];f[e*3+n]=r,f[t*3+n]=r}};for(let e=0;e+1<o;e++)if(n[e]===n[e+1])for(let t=0;t<s;t++)p(t*o+e,t*o+e+1);if(!t.wrapU)for(let e=0;e<s;e++)p(e*o,e*o+o-1);let m=t.vKey?r.map(t.vKey):r;for(let e=0;e+1<s;e++)if(m[e]===m[e+1])for(let t=0;t<o;t++)p(e*o+t,(e+1)*o+t);for(let e=0;e<s;e++){let t=!0;for(let n=1;n<o&&t;n++){let r=l[(e*o+n)*3]-l[e*o*3],i=l[(e*o+n)*3+1]-l[e*o*3+1],a=l[(e*o+n)*3+2]-l[e*o*3+2];r*r+i*i+a*a>1e-9&&(t=!1)}if(!t)continue;let n=0,r=0,i=0;for(let t=0;t<o;t++)n+=f[(e*o+t)*3],r+=f[(e*o+t)*3+1],i+=f[(e*o+t)*3+2];for(let t=0;t<o;t++)f[(e*o+t)*3]=n,f[(e*o+t)*3+1]=r,f[(e*o+t)*3+2]=i}for(let t=0;t<f.length;t+=3){let n=Math.hypot(f[t],f[t+1],f[t+2])||1;e.nrm.push(f[t]/n,f[t+1]/n,f[t+2]/n)}for(let t of d)e.idx.push(c+t)}function lg(e,t){let n=og>1?{...t,rows:t.rows.filter((e,n)=>n%og===0||n===t.rows.length-1||e.us.length===1).map(e=>({us:cg(e.us,!1),v:e.v}))}:t,r=e.vertexCount,i=[],a=[];for(let t of n.rows){a.push(i.length/3);for(let r of t.us){n.at(r,t.v,ag),i.push(ag.x,ag.y,ag.z);let a=n.paint(r,t.v,ag);e.pos.push(ag.x,ag.y,ag.z),e.col.push(a.c.r,a.c.g,a.c.b);let o=a.c2??a.c;e.col2.push(o.r,o.g,o.b),e.kind.push(a.kind??0);let s=n.uv?n.uv(r,t.v,ag):[0,0];e.uv.push(s[0],s[1]),rg(e,n.weights(ag,r,t.v))}}let o=[];for(let e=0;e+1<n.rows.length;e++){let t=n.rows[e].us,r=n.rows[e+1].us,s=a[e],c=a[e+1],l=0,u=0;for(;l<t.length-1||u<r.length-1;){let a=u>=r.length-1||l<t.length-1&&t[l+1]<r[u+1],d=a?[s+l,c+u,s+l+1]:[s+l,c+u,c+u+1];n.gap&&n.gap(e,(i[d[0]*3]+i[d[1]*3]+i[d[2]*3])/3)||o.push(...d),a?l++:u++}}let s=ug(i,o);for(let e=0;e<n.rows.length;e++){let t=a[e],r=a[e]+n.rows[e].us.length-1;if(r===t)continue;let o=i[t*3]-i[r*3],c=i[t*3+1]-i[r*3+1],l=i[t*3+2]-i[r*3+2];if(!(o*o+c*c+l*l>1e-10))for(let e=0;e<3;e++){let n=s[t*3+e]+s[r*3+e];s[t*3+e]=n,s[r*3+e]=n}}if(n.normal){let e=new j;n.rows.forEach((t,r)=>t.us.forEach((i,o)=>{let c=(a[r]+o)*3;if(!n.normal(i,t.v,e))return;let l=e.x*s[c]+e.y*s[c+1]+e.z*s[c+2]<0?-1:1;s[c]=e.x*l,s[c+1]=e.y*l,s[c+2]=e.z*l}))}for(let t=0;t<s.length;t+=3){let n=Math.hypot(s[t],s[t+1],s[t+2])||1;e.nrm.push(s[t]/n,s[t+1]/n,s[t+2]/n)}for(let t of o)e.idx.push(r+t)}function ug(e,t){let n=Array(e.length).fill(0);for(let r=0;r<t.length;r+=3){let i=t[r]*3,a=t[r+1]*3,o=t[r+2]*3,s=e[a]-e[i],c=e[a+1]-e[i+1],l=e[a+2]-e[i+2],u=e[o]-e[i],d=e[o+1]-e[i+1],f=e[o+2]-e[i+2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u;for(let e of[i,a,o])n[e]+=p,n[e+1]+=m,n[e+2]+=h}return n}function z(e,t,n){let r=[];for(let i=0;i<=n;i++)r.push(e+(t-e)*i/n);return r}function B(e,t=0){let n=[];for(let r=0;r<e;r++)n.push(t+Math.PI*2*r/e);return n}function dg(e,t){let n=e.filter(e=>!t.some(t=>Math.abs(t-e)<1e-6));for(let e of t)n.push(e,e);return n.sort((e,t)=>e-t)}function V(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function fg(e){return Math.max(0,Math.min(1,e))}function H(e,t,n){return e+(t-e)*n}var pg=class{ys;vs;ms;constructor(e){let t=[...e].sort((e,t)=>e[0]-t[0]);this.ys=t.map(e=>e[0]),this.vs=t.map(e=>e[1]);let n=t.length,r=[];for(let e=0;e<n-1;e++)r.push((this.vs[e+1]-this.vs[e])/(this.ys[e+1]-this.ys[e]));let i=Array(n).fill(0);if(n>1){i[0]=r[0],i[n-1]=r[n-2];for(let e=1;e<n-1;e++)i[e]=r[e-1]*r[e]<=0?0:(r[e-1]+r[e])/2;for(let e=0;e<n-1;e++){if(r[e]===0){i[e]=0,i[e+1]=0;continue}let t=i[e]/r[e],n=i[e+1]/r[e],a=t*t+n*n;if(a>9){let o=3/Math.sqrt(a);i[e]=o*t*r[e],i[e+1]=o*n*r[e]}}}this.ms=i}at(e){let{ys:t,vs:n,ms:r}=this,i=t.length;if(e<=t[0])return n[0];if(e>=t[i-1])return n[i-1];let a=0;for(;a<i-2&&e>t[a+1];)a++;let o=t[a+1]-t[a],s=(e-t[a])/o,c=s*s,l=c*s;return(2*l-3*c+1)*n[a]+(l-2*c+s)*o*r[a]+(-2*l+3*c)*n[a+1]+(l-c)*o*r[a+1]}};function mg(e,t,n,r){let i=Math.sin(e),a=Math.cos(e),o=(Math.abs(i)**+r+Math.abs(a)**+r)**(-1/r);return[i*o*t,a*o*n]}var U=class{pts=[];tan=[];nor=[];bin=[];n;constructor(e,t=32,n=new j(0,0,1)){let r=new fc(e,!1,`centripetal`);this.n=t;for(let e=0;e<=t;e++){let n=e/t;this.pts.push(r.getPoint(n)),this.tan.push(r.getTangent(n).normalize())}let i=n.clone().sub(this.tan[0].clone().multiplyScalar(n.dot(this.tan[0])));i.lengthSq()<1e-6&&(i=new j(1,0,0).cross(this.tan[0])),i.normalize();for(let e=0;e<=t;e++){if(e>0){let t=this.tan[e-1].clone().cross(this.tan[e]),n=t.length();if(n>1e-6){let e=Math.asin(Math.min(1,n));i.applyAxisAngle(t.normalize(),e)}i.sub(this.tan[e].clone().multiplyScalar(i.dot(this.tan[e]))).normalize()}this.nor.push(i.clone()),this.bin.push(this.tan[e].clone().cross(i).normalize())}}frame(e,t,n,r){let i=Math.max(0,Math.min(1,e))*this.n,a=Math.min(this.n-1,Math.floor(i)),o=i-a,s=this.pts[a],c=this.pts[a+1],l=this.nor[a],u=this.nor[a+1],d=this.bin[a],f=this.bin[a+1];return r.set(H(s.x,c.x,o)+H(l.x,u.x,o)*t+H(d.x,f.x,o)*n,H(s.y,c.y,o)+H(l.y,u.y,o)*t+H(d.y,f.y,o)*n,H(s.z,c.z,o)+H(l.z,u.z,o)*t+H(d.z,f.z,o)*n),r}point(e,t=new j){return this.frame(e,0,0,t)}};function W(e,t,n){let r=n.seg??10,i=n.steps??16;R(e,{us:z(0,Math.PI*2,r).slice(0,r),vs:dg(z(n.span?n.span[0]:0,n.span?n.span[1]:1,i),n.seams??[]),wrapU:!0,flip:!0,at:(e,r,i)=>{let[a,o]=n.radius(r,e);t.frame(r,Math.cos(e)*a,Math.sin(e)*o,i)},paint:(e,t,r)=>n.paint(t,e,r),weights:(e,t,r)=>n.weights(e,r),uv:n.uv?(e,t)=>n.uv(t,e):(e,t)=>[e/(Math.PI*2),t]})}function hg(e,t=.12,n=.12){return e<t?Math.sqrt(Math.max(0,1-(1-e/t)**2)):e>1-n?Math.sqrt(Math.max(0,1-((e-(1-n))/n)**2)):1}function G(e,t,n,r,i,a=14,o=10,s){let c=s?new le().setFromEuler(s):null,l=new j;R(e,{us:B(a),vs:z(0,Math.PI,o),wrapU:!0,at:(e,r,i)=>{l.set(Math.sin(r)*Math.sin(e),Math.cos(r),Math.sin(r)*Math.cos(e)),i.set(l.x*n[0],l.y*n[1],l.z*n[2]),c&&i.applyQuaternion(c),i.add(t)},paint:(e,t,n)=>(l.set(Math.sin(t)*Math.sin(e),Math.cos(t),Math.sin(t)*Math.cos(e)),c&&l.applyQuaternion(c),r(n,l)),weights:e=>i(e)})}function K(e){return e instanceof mi?e.clone():new mi(e)}function q(e,t){return e.clone().multiplyScalar(t)}function J(e,t,n){return e.clone().lerp(t,n)}function gg(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c={},l={},u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=[`setX`,`setY`,`setZ`,`setW`];for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.attributes[n];c[n]=new r.constructor(new r.array.constructor(r.count*r.itemSize),r.itemSize,r.normalized);let i=e.morphAttributes[n];i&&(l[n]||(l[n]=[]),i.forEach((e,t)=>{let r=new e.array.constructor(e.count*e.itemSize);l[n][t]=new e.constructor(r,e.itemSize,e.normalized)}))}let p=t*.5,m=10**Math.log10(1/t),h=p*m;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${~~(r[d[e]](i)*m+h)},`}if(a in n)u.push(n[a]);else{for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),a=e.morphAttributes[n],u=r.itemSize,p=c[n],m=l[n];for(let e=0;e<u;e++){let t=d[e],n=f[e];if(p[n](o,r[t](i)),a)for(let e=0,r=a.length;e<r;e++)m[e][n](o,a[e][t](i))}}n[a]=o,u.push(o),o++}}let g=e.clone();for(let t in e.attributes){let e=c[t];if(g.setAttribute(t,new e.constructor(e.array.slice(0,o*e.itemSize),e.itemSize,e.normalized)),t in l)for(let e=0;e<l[t].length;e++){let n=l[t][e];g.morphAttributes[t][e]=new n.constructor(n.array.slice(0,o*n.itemSize),n.itemSize,n.normalized)}}return g.setIndex(u),g}let _g=new j,e_=new j;var t_=class{modify(e,t){e=e.clone(),delete e.morphAttributes.position,delete e.morphAttributes.normal;let n=e.attributes;for(let t in n)t!==`position`&&t!==`uv`&&t!==`normal`&&t!==`tangent`&&t!==`color`&&e.deleteAttribute(t);e=gg(e);let r=[],i=[],a=e.getAttribute(`position`),o=e.getAttribute(`uv`),s=e.getAttribute(`normal`),c=e.getAttribute(`tangent`),l=e.getAttribute(`color`),u=null,d=null,f=null,p=null;for(let e=0;e<a.count;e++){let t=new j().fromBufferAttribute(a,e);o&&(d=new y().fromBufferAttribute(o,e)),s&&(f=new j().fromBufferAttribute(s,e)),c&&(u=new ce().fromBufferAttribute(c,e)),l&&(p=new mi().fromBufferAttribute(l,e));let n=new d_(t,d,f,u,p);r.push(n)}let m=e.getIndex();if(m!==null)for(let e=0;e<m.count;e+=3){let t=m.getX(e),n=m.getX(e+1),a=m.getX(e+2),o=new u_(r[t],r[n],r[a],t,n,a);i.push(o)}else for(let e=0;e<a.count;e+=3){let t=e,n=e+1,a=e+2,o=new u_(r[t],r[n],r[a],t,n,a);i.push(o)}for(let e=0,t=r.length;e<t;e++)a_(r[e]);let h,g=t;for(;g--;){if(!(h=l_(r))){console.log(`THREE.SimplifyModifier: No next vertex`);break}c_(r,i,h,h.collapseNeighbor)}let _=new ha,v=[],b=[],x=[],S=[],C=[];m=[];for(let e=0;e<r.length;e++){let t=r[e];v.push(t.position.x,t.position.y,t.position.z),t.uv&&b.push(t.uv.x,t.uv.y),t.normal&&x.push(t.normal.x,t.normal.y,t.normal.z),t.tangent&&S.push(t.tangent.x,t.tangent.y,t.tangent.z,t.tangent.w),t.color&&C.push(t.color.r,t.color.g,t.color.b),t.id=e}for(let e=0;e<i.length;e++){let t=i[e];m.push(t.v1.id,t.v2.id,t.v3.id)}return _.setAttribute(`position`,new M(v,3)),b.length>0&&_.setAttribute(`uv`,new M(b,2)),x.length>0&&_.setAttribute(`normal`,new M(x,3)),S.length>0&&_.setAttribute(`tangent`,new M(S,4)),C.length>0&&_.setAttribute(`color`,new M(C,3)),_.setIndex(m),_}};function n_(e,t){e.indexOf(t)===-1&&e.push(t)}function r_(e,t){let n=e.indexOf(t);n>-1&&e.splice(n,1)}function i_(e,t){let n=t.position.distanceTo(e.position),r=0,i=[];for(let n=0,r=e.faces.length;n<r;n++){let r=e.faces[n];r.hasVertex(t)&&i.push(r)}for(let t=0,n=e.faces.length;t<n;t++){let n=1,a=e.faces[t];for(let e=0;e<i.length;e++){let t=i[e],r=a.normal.dot(t.normal);n=Math.min(n,(1.001-r)/2)}r=Math.max(r,n)}return i.length<2&&(r=1),n*r+0}function a_(e){if(e.neighbors.length===0)e.collapseNeighbor=null,e.collapseCost=-.01;else{e.collapseCost=1e5,e.collapseNeighbor=null;for(let t=0;t<e.neighbors.length;t++){let n=i_(e,e.neighbors[t]);e.collapseNeighbor||(e.collapseNeighbor=e.neighbors[t],e.collapseCost=n,e.minCost=n,e.totalCost=0,e.costCount=0),e.costCount++,e.totalCost+=n,n<e.minCost&&(e.collapseNeighbor=e.neighbors[t],e.minCost=n)}e.collapseCost=e.totalCost/e.costCount}}function o_(e,t){for(console.assert(e.faces.length===0);e.neighbors.length;)r_(e.neighbors.pop().neighbors,e);r_(t,e)}function s_(e,t){r_(t,e),e.v1&&r_(e.v1.faces,e),e.v2&&r_(e.v2.faces,e),e.v3&&r_(e.v3.faces,e);let n=[e.v1,e.v2,e.v3];for(let e=0;e<3;e++){let t=n[e],r=n[(e+1)%3];t&&r&&(t.removeIfNonNeighbor(r),r.removeIfNonNeighbor(t))}}function c_(e,t,n,r){if(!r){o_(n,e);return}r.uv&&n.uv.copy(r.uv),r.normal&&r.normal.add(n.normal).normalize(),r.tangent&&r.tangent.add(n.tangent).normalize();let i=[];for(let e=0;e<n.neighbors.length;e++)i.push(n.neighbors[e]);for(let e=n.faces.length-1;e>=0;e--)n.faces[e]&&n.faces[e].hasVertex(r)&&s_(n.faces[e],t);for(let e=n.faces.length-1;e>=0;e--)n.faces[e].replaceVertex(n,r);o_(n,e);for(let e=0;e<i.length;e++)a_(i[e])}function l_(e){let t=e[0];for(let n=0;n<e.length;n++)e[n].collapseCost<t.collapseCost&&(t=e[n]);return t}var u_=class{constructor(e,t,n,r,i,a){this.a=r,this.b=i,this.c=a,this.v1=e,this.v2=t,this.v3=n,this.normal=new j,this.computeNormal(),e.faces.push(this),e.addUniqueNeighbor(t),e.addUniqueNeighbor(n),t.faces.push(this),t.addUniqueNeighbor(e),t.addUniqueNeighbor(n),n.faces.push(this),n.addUniqueNeighbor(e),n.addUniqueNeighbor(t)}computeNormal(){let e=this.v1.position,t=this.v2.position,n=this.v3.position;_g.subVectors(n,t),e_.subVectors(e,t),_g.cross(e_).normalize(),this.normal.copy(_g)}hasVertex(e){return e===this.v1||e===this.v2||e===this.v3}replaceVertex(e,t){e===this.v1?this.v1=t:e===this.v2?this.v2=t:e===this.v3&&(this.v3=t),r_(e.faces,this),t.faces.push(this),e.removeIfNonNeighbor(this.v1),this.v1.removeIfNonNeighbor(e),e.removeIfNonNeighbor(this.v2),this.v2.removeIfNonNeighbor(e),e.removeIfNonNeighbor(this.v3),this.v3.removeIfNonNeighbor(e),this.v1.addUniqueNeighbor(this.v2),this.v1.addUniqueNeighbor(this.v3),this.v2.addUniqueNeighbor(this.v1),this.v2.addUniqueNeighbor(this.v3),this.v3.addUniqueNeighbor(this.v1),this.v3.addUniqueNeighbor(this.v2),this.computeNormal()}},d_=class{constructor(e,t,n,r,i){this.position=e,this.uv=t,this.normal=n,this.tangent=r,this.color=i,this.id=-1,this.faces=[],this.neighbors=[],this.collapseCost=0,this.collapseNeighbor=null}addUniqueNeighbor(e){n_(this.neighbors,e)}removeIfNonNeighbor(e){let t=this.neighbors,n=this.faces,r=t.indexOf(e);if(r!==-1){for(let t=0;t<n.length;t++)if(n[t].hasVertex(e))return;t.splice(r,1)}}};let f_=(e,t,n,r,i=0,a,o={})=>({kind:0,a:e,r:t,bone:n,tags:r,k:i,rot:a,...o}),p_=(e,t,n,r,i,a,o=0,s=1,c={})=>({kind:1,a:e,b:t,r:[n,r,s],bone:i,tags:a,k:o,...c});function m_(e){if(e.kind!==0||e.m)return;let[t,n,r]=e.rot??[0,0,0],i=new mn(t,n,r,`YXZ`),a=new rn().makeRotationFromEuler(i).invert().elements;e.m=[a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]]}function h_(e,t,n,r){if(e.kind===0){let i=t-e.a[0],a=n-e.a[1],o=r-e.a[2];if(e.m){let t=e.m,n=t[0]*i+t[1]*a+t[2]*o,r=t[3]*i+t[4]*a+t[5]*o,s=t[6]*i+t[7]*a+t[8]*o;i=n,a=r,o=s}let s=i/e.r[0],c=a/e.r[1],l=o/e.r[2],u=Math.sqrt(s*s+c*c+l*l),d=s/e.r[0],f=c/e.r[1],p=l/e.r[2],m=Math.sqrt(d*d+f*f+p*p);return m<1e-9?-Math.min(e.r[0],e.r[1],e.r[2]):u*(u-1)/m}if(e.kind===2){let i=t-e.a[0],a=n-e.a[1],o=r-e.a[2];return Math.sqrt(i*i+a*a+o*o)-e.r[0]}let i=e.b,a=e.r[2],o=(e.a[1]+i[1])/2,s=o+(n-o)/a,c=e.r[0],l=e.r[1],u=i[0]-e.a[0],d=(i[1]-e.a[1])/a,f=i[2]-e.a[2],p=t-e.a[0],m=s-(o+(e.a[1]-o)/a),h=r-e.a[2],g=u*u+d*d+f*f,_=c-l,v=g-_*_,y=1/g,b=p*u+m*d+h*f,x=b-g,S=p*g-u*b,C=m*g-d*b,w=h*g-f*b,T=S*S+C*C+w*w,E=b*b*g,D=x*x*g,O=Math.sign(_)*_*_*T;return(Math.sign(x)*v*D>O?Math.sqrt(T+D)*y-l:Math.sign(b)*v*E<O?Math.sqrt(T+E)*y-c:(Math.sqrt(T*v*y)+b*_)*y-c)*(a<1?Math.max(a,.5):1)}let g_=(e,t,n)=>{if(n<=0)return Math.min(e,t);let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25},__=(e,t,n)=>-g_(-e,-t,n);function e1(e){if(e.kind===1){let t=e.b,n=Math.max(e.r[0],e.r[1])/Math.min(1,e.r[2]);return[Math.min(e.a[0],t[0])-n,Math.min(e.a[1],t[1])-n,Math.min(e.a[2],t[2])-n,Math.max(e.a[0],t[0])+n,Math.max(e.a[1],t[1])+n,Math.max(e.a[2],t[2])+n]}let t=Math.max(e.r[0],e.r[1],e.r[2]);return[e.a[0]-t,e.a[1]-t,e.a[2]-t,e.a[0]+t,e.a[1]+t,e.a[2]+t]}function t1(e,t,n=0,r={}){e.forEach(m_);let i=e.filter(e=>e.kind!==2),a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0;for(let e of i){let t=e1(e);a=Math.min(a,t[0]),o=Math.min(o,t[1]),s=Math.min(s,t[2]),c=Math.max(c,t[3]),l=Math.max(l,t[4]),u=Math.max(u,t[5])}let d=t*3;a-=d,o-=d,s-=d,c+=d,l+=d,u+=d;let f=Math.ceil((c-a)/t)+1,p=Math.ceil((l-o)/t)+1,m=Math.ceil((u-s)/t)+1,h=t*4,g=e.map(e=>{let t=e.kind===2?[e.a[0]-e.r[0],e.a[1]-e.r[0],e.a[2]-e.r[0],e.a[0]+e.r[0],e.a[1]+e.r[0],e.a[2]+e.r[0]]:e1(e),n=e.k+h;return[t[0]-n,t[1]-n,t[2]-n,t[3]+n,t[4]+n,t[5]+n]}),_=(e,t,n,r)=>{let i=g[e];return t>=i[0]&&t<=i[3]&&n>=i[1]&&n<=i[4]&&r>=i[2]&&r<=i[5]},v=t*6,y=Math.ceil((c-a)/v)+1,b=Math.ceil((l-o)/v)+1,x=Math.ceil((u-s)/v)+1,S=(e,t)=>{for(let t=0;t<y*b*x;t++)e.push([]);t.forEach((t,n)=>{let r=Math.max(0,Math.floor((t[0]-a)/v)),i=Math.min(y-1,Math.floor((t[3]-a)/v)),c=Math.max(0,Math.floor((t[1]-o)/v)),l=Math.min(b-1,Math.floor((t[4]-o)/v)),u=Math.max(0,Math.floor((t[2]-s)/v)),d=Math.min(x-1,Math.floor((t[5]-s)/v));for(let t=u;t<=d;t++)for(let a=c;a<=l;a++)for(let o=r;o<=i;o++)e[o+y*(a+b*t)].push(n)})},C=(e,t,n)=>r1(Math.floor((e-a)/v),y)+y*(r1(Math.floor((t-o)/v),b)+b*r1(Math.floor((n-s)/v),x)),w=[];S(w,g);let T=e.map(e=>e.kind===2?[e.a[0]-e.r[0],e.a[1]-e.r[0],e.a[2]-e.r[0],e.a[0]+e.r[0],e.a[1]+e.r[0],e.a[2]+e.r[0]]:e1(e)),E=(t,n,r)=>{let i=10;for(let a of w[C(t,n,r)]){if(!_(a,t,n,r))continue;let o=e[a];if(o.kind!==2){let e=T[a],s=Math.max(e[0]-t,0,t-e[3]),c=Math.max(e[1]-n,0,n-e[4]),l=Math.max(e[2]-r,0,r-e[5]),u=i+o.k;if(u<0||s*s+c*c+l*l>u*u)continue}let s=h_(o,t,n,r);i=o.kind===2?__(i,-s,o.k):g_(i,s,o.k)}return i},D=new Float32Array(f*p*m).fill(10),O=(e,t,n)=>e+f*(t+p*n),k=Math.ceil((f-1)/3),A=Math.ceil((p-1)/3),ee=Math.ceil((m-1)/3),te=new Float32Array((k+1)*(A+1)*(ee+1)),ne=(e,t,n)=>e+(k+1)*(t+(A+1)*n);for(let e=0;e<=ee;e++)for(let n=0;n<=A;n++)for(let r=0;r<=k;r++)te[ne(r,n,e)]=E(a+Math.min(r*3,f-1)*t,o+Math.min(n*3,p-1)*t,s+Math.min(e*3,m-1)*t);let re=t*3*1.07;for(let e=0;e<ee;e++)for(let n=0;n<A;n++)for(let r=0;r<k;r++){let i=1/0,c=-1/0;for(let t=0;t<8;t++){let a=te[ne(r+(t&1),n+(t>>1&1),e+(t>>2))];i=Math.min(i,a),c=Math.max(c,a)}let l=r*3,u=r===k-1?f-1:l+3-1,d=n*3,h=n===A-1?p-1:d+3-1,g=e*3,_=e===ee-1?m-1:g+3-1,v=i>re?i:c<-re?c:0;for(let e=g;e<=_;e++)for(let n=d;n<=h;n++)for(let r=l;r<=u;r++)D[O(r,n,e)]=v===0?E(a+r*t,o+n*t,s+e*t):v}let ie=new Int32Array((f-1)*(p-1)*(m-1)).fill(-1),ae=(e,t,n)=>e+(f-1)*(t+(p-1)*n),oe=[],se=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],ce=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],le=/* @__PURE__ */ new Float32Array(8),j=t*1.9;for(let e=0;e<m-1;e++)for(let n=0;n<p-1;n++)for(let r=0;r<f-1;r++){let i=D[O(r,n,e)];if(i>j||i<-j)continue;let c=0;for(let t=0;t<8;t++)le[t]=D[O(r+se[t][0],n+se[t][1],e+se[t][2])],le[t]<0&&(c|=1<<t);if(c===0||c===255)continue;let l=0,u=0,d=0,f=0;for(let[e,t]of ce){if(le[e]<0==le[t]<0)continue;let n=le[e]/(le[e]-le[t]);l+=se[e][0]+(se[t][0]-se[e][0])*n,u+=se[e][1]+(se[t][1]-se[e][1])*n,d+=se[e][2]+(se[t][2]-se[e][2])*n,f++}ie[ae(r,n,e)]=oe.length/3,oe.push(a+(r+l/f)*t,o+(n+u/f)*t,s+(e+d/f)*t)}let ue=[],de=(e,t,n,r,i)=>{e<0||t<0||n<0||r<0||(i?ue.push(e,r,n,e,n,t):ue.push(e,t,n,e,n,r))};for(let e=1;e<m-1;e++)for(let t=1;t<p-1;t++)for(let n=1;n<f-1;n++){let r=D[O(n,t,e)]<0;r!==D[O(n+1,t,e)]<0&&de(ie[ae(n,t-1,e-1)],ie[ae(n,t,e-1)],ie[ae(n,t,e)],ie[ae(n,t-1,e)],!r),r!==D[O(n,t+1,e)]<0&&de(ie[ae(n-1,t,e-1)],ie[ae(n-1,t,e)],ie[ae(n,t,e)],ie[ae(n,t,e-1)],!r),r!==D[O(n,t,e+1)]<0&&de(ie[ae(n-1,t-1,e)],ie[ae(n,t-1,e)],ie[ae(n,t,e)],ie[ae(n-1,t,e)],!r)}let fe=oe.length/3,pe=new Float32Array(oe),me=Array.from({length:fe},()=>[]);for(let e=0;e<ue.length;e+=3)for(let t=0;t<3;t++){let n=ue[e+t],r=ue[e+(t+1)%3];me[n].includes(r)||me[n].push(r),me[r].includes(n)||me[r].push(n)}let he=e=>{let t=new Float32Array(pe);for(let n=0;n<fe;n++){let r=me[n];if(!r.length)continue;let i=0,a=0,o=0;for(let e of r)i+=pe[e*3],a+=pe[e*3+1],o+=pe[e*3+2];let s=r.length;t[n*3]+=(i/s-pe[n*3])*e,t[n*3+1]+=(a/s-pe[n*3+1])*e,t[n*3+2]+=(o/s-pe[n*3+2])*e}pe.set(t)},ge=t*.25,_e=new Float32Array(fe*3),et=()=>{for(let e=0;e<fe;e++){let n=pe[e*3],r=pe[e*3+1],i=pe[e*3+2],a=E(n,r,i),o=(E(n+ge,r,i)-a)/ge,s=(E(n,r+ge,i)-a)/ge,c=(E(n,r,i+ge)-a)/ge,l=o*o+s*s+c*c||1,u=Math.sqrt(l);_e[e*3]=o/u,_e[e*3+1]=s/u,_e[e*3+2]=c/u,Math.abs(a)>t*2||(pe[e*3]-=o*a/l,pe[e*3+1]-=s*a/l,pe[e*3+2]-=c*a/l)}};for(let e=0;e<(r.smooth??2);e++)he(.5),he(-.53);et(),he(.35),he(-.36),et();for(let e=0;e<(r.normalSmooth??2);e++){let e=new Float32Array(_e);for(let t=0;t<fe;t++){let n=me[t],r=_e[t*3],i=_e[t*3+1],a=_e[t*3+2];for(let e of n)r+=_e[e*3],i+=_e[e*3+1],a+=_e[e*3+2];let o=Math.sqrt(r*r+i*i+a*a)||1;e[t*3]=r/o,e[t*3+1]=i/o,e[t*3+2]=a/o}_e.set(e)}let tt=new Uint16Array(fe*4),nt=new Float32Array(fe*4),rt=new Float32Array(fe*Math.max(1,n)),it=r.weightSoft??t*2.5,at=/* @__PURE__ */ new Float32Array(256),ot=[],st=new Float32Array(i.length),ct=i.map(e=>{let t=e1(e),n=(e.soft??it)*6+e.k;return[t[0]-n,t[1]-n,t[2]-n,t[3]+n,t[4]+n,t[5]+n]}),lt=[];S(lt,ct);for(let e=0;e<fe;e++){let t=pe[e*3],r=pe[e*3+1],a=pe[e*3+2],o=1/0;st.fill(1/0);for(let e of lt[C(t,r,a)]){let n=ct[e];t<n[0]||t>n[3]||r<n[1]||r>n[4]||a<n[2]||a>n[5]?st[e]=1/0:(st[e]=h_(i[e],t,r,a),o=Math.min(o,st[e]))}ot.length=0;let s=0;for(let t=0;t<i.length;t++){if(st[t]===1/0)continue;let r=i[t],a=Math.exp(-(st[t]-o)/(r.soft??it))*(r.influence??1);if(!(a<.0025)&&(at[r.bone]===0&&ot.push(r.bone),at[r.bone]+=a,n)){for(let t=0;t<n;t++)r.tags&1<<t&&(rt[e*n+t]+=a);s+=a}}if(n&&s>0)for(let t=0;t<n;t++)rt[e*n+t]/=s;ot.sort((e,t)=>at[t]-at[e]);let c=0;for(let e=0;e<Math.min(4,ot.length);e++)c+=at[ot[e]];for(let t=0;t<Math.min(4,ot.length);t++)tt[e*4+t]=ot[t],nt[e*4+t]=at[ot[t]]/c;ot.length||(nt[e*4]=1);for(let e of ot)at[e]=0}r.weightSmooth&&n1(me,tt,nt,r.weightSmooth);let ut=new Uint32Array(ue);for(let e=0;e<ut.length;e+=6){let t=ut[e],n=ut[e+1],r=ut[e+2],i=ut[e+5],a=i1(pe,t,r);i1(pe,n,i)<a&&(ut[e]=t,ut[e+1]=n,ut[e+2]=i,ut[e+3]=n,ut[e+4]=r,ut[e+5]=i)}return{positions:pe,normals:_e,indices:ut,skinIndex:tt,skinWeight:nt,tagWeights:rt,tagCount:n}}function n1(e,t,n,r){let i=e.length,a=0;for(let e=0;e<i*4;e++)a=Math.max(a,t[e]);let o=a+1,s=new Float32Array(i*o);for(let e=0;e<i;e++)for(let r=0;r<4;r++)s[e*o+t[e*4+r]]+=n[e*4+r];let c=new Float32Array(i*o);for(let t=0;t<r;t++){for(let t=0;t<i;t++){let n=e[t],r=t*o;if(!n.length){for(let e=0;e<o;e++)c[r+e]=s[r+e];continue}let i=.5/n.length;for(let e=0;e<o;e++)c[r+e]=s[r+e]*.5;for(let e of n){let t=e*o;for(let e=0;e<o;e++)c[r+e]+=s[t+e]*i}}let t=s;s=c,c=t}for(let e=0;e<i;e++){let r=e*o,i=[-1,-1,-1,-1];for(let e=0;e<o;e++){let t=s[r+e];if(!(t<=0)){for(let n=0;n<4;n++)if(i[n]<0||t>s[r+i[n]]){i.splice(n,0,e),i.length=4;break}}}let a=0;for(let e of i)e>=0&&(a+=s[r+e]);for(let o=0;o<4;o++)t[e*4+o]=i[o]>=0?i[o]:0,n[e*4+o]=i[o]>=0&&a>0?s[r+i[o]]/a:0;a<=0&&(n[e*4]=1)}}let r1=(e,t)=>e<0?0:e>=t?t-1:e,i1=(e,t,n)=>(e[t*3]-e[n*3])**2+(e[t*3+1]-e[n*3+1])**2+(e[t*3+2]-e[n*3+2])**2,a1=[{k:`i`,y:-.078,z:.0305,len:.079,r:.0082,curl:[.1,.2,.13]},{k:`m`,y:-.081,z:.0105,len:.088,r:.0085,curl:[.13,.25,.16]},{k:`r`,y:-.079,z:-.0098,len:.083,r:.0079,curl:[.17,.3,.18]},{k:`p`,y:-.074,z:-.0292,len:.067,r:.0068,curl:[.22,.34,.2]}],o1=[.45,.31,.24];function s1(e,t){let n=a1[e],r=new j(0,n.y,n.z),i=[r.clone()],a=0;for(let e=0;e<3;e++)a+=n.curl[e],r=r.clone().add(new j(-t*Math.sin(a),-Math.cos(a),(n.z-.004)*1.1).multiplyScalar(n.len*o1[e])),i.push(r);return i}function c1(e){return[new j(-e*.004,-.008,.017),new j(-e*.01,-.052,.041),new j(-e*.014,-.078,.047),new j(-e*.018,-.103,.044)]}let l1={el:0,wr:1,finger:[2,4,6,8],finger2:[3,5,7,9],th:10,th2:11},u1=e=>[e.x,e.y,e.z];function d1(){let e=l1,t=[f_([0,0,0],[.0218,.075,.0288],e.wr,0),f_([0,-.046,.001],[.0142,.05,.0418],e.wr,0,.012),f_([.001,-.075,.001],[.0124,.015,.0442],e.wr,0,.01),f_([-.005,-.031,.022],[.0098,.024,.0128],e.wr,0,.011),f_([-.0052,-.05,-.03],[.0095,.03,.011],e.wr,0,.01)];a1.forEach((n,r)=>{let[i,a,o,s]=s1(r,1),c=i.clone().add(new j(0,.01,0)),l=n.r,u=s.clone().addScaledVector(s.clone().sub(o).normalize(),-l*.66);t.push(p_(u1(c),u1(a),l*1.02,l*.93,e.finger[r],0,.0055)),t.push(p_(u1(a),u1(o),l*.93,l*.84,e.finger2[r],0,.0016)),t.push(p_(u1(o),u1(u),l*.82,l*.68,e.finger2[r],0,.0016))});let[n,r,i,a]=c1(1),o=a.clone().addScaledVector(a.clone().sub(i).normalize(),-.0078*.6);return t.push(p_(u1(n),u1(r),.0112,.0098,e.th,0,.009)),t.push(p_(u1(r),u1(i),.0098,.009,e.th2,0,.002)),t.push(p_(u1(i),u1(o),.0089,.0078,e.th2,0,.002)),t}let f1=null;function p1(){if(f1)return f1;let e=t1(d1(),.0027,0,{smooth:2,normalSmooth:2,weightSoft:.004,weightSmooth:2}),t=e.positions,n=[];for(let r=0;r<e.indices.length;r+=3){let i=e.indices[r],a=e.indices[r+1],o=e.indices[r+2];t[i*3+1]>.042&&t[a*3+1]>.042&&t[o*3+1]>.042||n.push(i,a,o)}let r=new ha;r.setAttribute(`position`,new aa(e.positions,3)),r.setAttribute(`normal`,new aa(e.normals,3)),r.setIndex(n);let i=new Set(n).size,a=new t_().modify(r,Math.max(0,i-2300));r.dispose();let o=a.getAttribute(`position`).array,s=a.getAttribute(`normal`).array,c=o.length/3,l=.006,u=(e,t,n)=>`${Math.floor(e/l)},${Math.floor(t/l)},${Math.floor(n/l)}`,d=/* @__PURE__ */ new Map;for(let e=0;e<t.length/3;e++){let n=u(t[e*3],t[e*3+1],t[e*3+2]);(d.get(n)??d.set(n,[]).get(n)).push(e)}let f=new Uint16Array(c*4),p=new Float32Array(c*4),m=e.normals;for(let n=0;n<c;n++){let r=o[n*3],i=o[n*3+1],a=o[n*3+2],c=-1,u=1/0,h=Math.floor(r/l),g=Math.floor(i/l),_=Math.floor(a/l);for(let e=-1;e<=1;e++)for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++)for(let f of d.get(`${h+e},${g+o},${_+l}`)??[]){if(m[f*3]*s[n*3]+m[f*3+1]*s[n*3+1]+m[f*3+2]*s[n*3+2]<.2)continue;let e=(t[f*3]-r)**2+(t[f*3+1]-i)**2+(t[f*3+2]-a)**2;e<u&&(u=e,c=f)}c<0&&(c=0);for(let t=0;t<4;t++)f[n*4+t]=e.skinIndex[c*4+t],p[n*4+t]=e.skinWeight[c*4+t]}let h=a.getIndex();return f1={positions:o,normals:s,indices:h?Uint32Array.from(h.array):Uint32Array.from({length:c},(e,t)=>t),skinIndex:f,skinWeight:p,tagWeights:/* @__PURE__ */ new Float32Array,tagCount:0},a.dispose(),f1}function m1(e,t){let n=t===`child`?1:t===`teen`?.4:0;return{jaw:e.jaw*(1-n*.5),nose:e.nose,female:e.sex===`female`,child:n,width:e.faceWidth,length:e.faceLength,cheeks:e.cheekbones,age:+(t===`elder`),lips:e.lipFullness,eyeShape:e.eyeShape,brow:e.browShape,jawAngle:e.jawAngle,chin:e.chin,chinWidth:e.chinWidth,noseWidth:e.noseWidth,noseBridge:e.noseBridge,noseTip:e.noseTip,cheekFullness:e.cheekFullness,cheekboneHeight:e.cheekboneHeight,forehead:e.forehead}}function h1(e,t){let n=t.child,r=.0121+e.eyeSize*.0048+n*.0022,i=.118-n*.006,a=.55+e.nose*.9-n*.12,o=i-(.033+e.nose*.011-n*.006)+(e.noseTip-.5)*.004,s=o-(.0105+e.nose*.003-n*.002)-(e.noseTip-.5)*.002,c=Math.min(s-.012,.062-e.faceLength*.02-n*.004-(e.mouthHeight-.5)*.008),l=+!!t.female,u=H(.65,1.4,e.upperLip),d=H(1.12,.92,e.upperLip),f=(.0034+e.lipFullness*.0046+l*6e-4)*(1-n*.15)*(1-t.age*.25)*u,p=(.005+e.lipFullness*.0052+l*6e-4)*(1-n*.15)*(1-t.age*.2)*d;return{eyeX:.0262+e.eyeSpacing*.0085+e.faceWidth*.005+n*.001,eyeY:i,eyeZ:0,eyeR:r,mouthY:c,mouthZ:0,mouthW:.015+e.mouthWidth*.017-n*.002,noseTipY:o,noseBaseY:s,alaX:(.0098+a*.0022+e.faceWidth*.0014)*(1-n*.12)*H(.8,1.25,e.noseWidth),noseProj:a,lipUp:f,lipLo:p,chinY:c-p-.016-e.faceLength*.004-(e.chin-.5)*.004,browY:i+.03}}let g1=h1({eyeSize:.5,eyeSpacing:.5,faceWidth:.5,faceLength:.5,mouthWidth:.5,lipFullness:.5,nose:.5,upperLip:.5,mouthHeight:.5,noseWidth:.5,noseTip:.5,chin:.5},{jaw:.5,nose:.5,female:!0,child:0,width:.5,length:.5,cheeks:.5,age:0,lips:.5,eyeShape:.5,brow:.5,jawAngle:.5,chin:.5,chinWidth:.5,noseWidth:.5,noseBridge:.5,noseTip:.5,cheekFullness:.5,cheekboneHeight:.5,forehead:.5});function _1(e,t,n,r){return Math.exp(-((e/n)**2+(t/r)**2))}function e0(e,t,n){let r=fg(.5+.5*(t-e)/n);return H(e,t,r)+n*r*(1-r)}var t0=class{xs;ys;constructor(e,t){this.xs=e,this.ys=t}at(e){let{xs:t,ys:n}=this;if(e<=t[0])return n[0]+(e-t[0]);let r=t.length;if(e>=t[r-1])return n[r-1]+(e-t[r-1]);let i=0;for(;i<r-2&&e>t[i+1];)i++;return H(n[i],n[i+1],(e-t[i])/(t[i+1]-t[i]))}};function n0(e,t){let n=.020000000000000018,r=-.025+e.eyeShape*.1,i=(.41+e.eyeShape*.1+e.child*.05)*(1-e.age*.14),a=.25+e.child*.05-e.eyeShape*.04,o=(e,t,r)=>{let i=(e-n)/1.08;return Math.abs(i)>=1?0:(1-i*i)**r*(1+t*i)};return{rho:t.eyeR*1.075+5e-4+e.age*3e-4,up:e=>r*(e-n)+i*o(e,-.16,.62),lo:e=>r*(e-n)-a*o(e,.22,.85),crease:(.0058+e.eyeShape*.0012-e.child*.0012)*(1-e.age*.3)}}function r0(e,t,n,r){let i=e-n.eyeX,a=t-n.eyeY,o=r.rho,s=Math.hypot(i,a);if(s>=o*.995)return null;let c=Math.asin(i/o),l=Math.asin(Math.max(-1,Math.min(1,a/(o*Math.cos(c))))),u=r.up(c),d=r.lo(c),f=o*(l-u),p=o*(d-l),m=o*(c>0?c-1.1:-1.06-c);return{a:c,e:l,r:s,d:e0(Math.max(f,p),m,.0012),dUp:f,dLo:p,dCorner:m}}function i0(e,t){return(e.e>(t.up(e.a)+t.lo(e.a))/2?V(t.crease+.0062,t.crease+4e-4,e.dUp):V(.0094,.0034,e.dLo))*V(.0048,4e-4,e.dCorner)*V(t.rho*.99,t.rho*.86,e.r)}function a0(e,t,n,r){let i=r0(e,t,n,r);if(!i)return 0;let a=r.up(i.a),o=r.lo(i.a);return i.e<=(a+o)/2?0:fg((a-o+.07)/.98)*V(r.crease+.0028,r.crease-.0012,i.dUp)*V(.0032,-6e-4,i.dCorner)*V(r.rho*.99,r.rho*.9,i.r)}function o0(e,t,n,r,i,a){let o=r0(e,t,i,a);if(!o)return n;let s=i0(o,a),c=V(-.03,.03,o.e-(a.up(o.a)+a.lo(o.a))/2),l=a.rho+(c-.5)*5e-4,u=e-i.eyeX,d=t-i.eyeY,f=i.eyeZ+Math.sqrt(Math.max(0,l*l-u*u-d*d)),p=Math.max(0,Math.sin(Math.PI*fg(o.dUp/a.crease)));f+=c*(35e-5*p-(55e-5+r.age*4e-4)*Math.exp(-(((o.dUp-a.crease)/9e-4)**2))),f+=(1-c)*(1e-4*Math.exp(-(((o.dLo-.0016)/.0012)**2))-(25e-5+r.age*6e-4)*Math.exp(-(((o.dLo-.0062)/.0018)**2)));let m=H(n,f,s),h=Math.exp(-(((o.a- -.9600000000000001)/.1)**2));return m-.0055*V(28e-5,-.0014,o.d)*(1-.82*h)*s}function s0(e,t,n,r){let i=Math.abs(e),a=r.noseProj,o=r.eyeY+.003,s=r.noseTipY,c=r.noseBaseY;if(t>o+.03||t<c-.01||i>.03)return 0;let l=(.0094+a*.0064)*(1-n.child*.2),u=H(.82,1.25,n.noseWidth),d=fg((o-t)/(o-s)),f=(.0014*Math.max(0,n.nose-.45)+.0018*Math.max(0,n.noseBridge-.5))*Math.exp(-(((d-.45)/.18)**2))*(1-n.child),p=H((.0028-n.child*.0012)*H(.45,1.6,n.noseBridge),l*.9,d**.8)+f*(1-V(.6,.95,d)),m=H(.0044,.0062,d)*(.88+.22*a)*H(.9,1.15,n.noseWidth),h=t>o?Math.exp(-(((t-o)/.0085)**2)):1,g=t<s+.004?Math.exp(-(((s+.004-t)/.006)**2)):1,_=p*Math.exp(-((e/m)**2))*h*g,v=(.0058+.0014*a)*u,y=(e/v)**2+((t-(s-.0016))/.0122)**2,b=l*Math.exp(-y)*V(c-.007,c+.002,t),x=l*.8*_1(i-.0023,t-(s-4e-4),v*.72,.0066),S=H(s,c,.5),C=r.alaX*.88,w=l*.36*_1(i-C,t-S,.0048,.0044),T=l*(.72+n.child*.1)*_1(e,t-H(s,c,.55),r.alaX*.84,.006),E=(_**3+b**3+x**3+w**3+T**3)**(1/3),D=(i-C)/.0055,O=(t-S)/.005;return E-=8e-4*Math.exp(-(((Math.hypot(D,O)-1.12)/.24)**2))*V(-.55,.35,D*.75+O*.66),E+=.0014*_1(e,t-(c+.004),.0022,.0035),E-=.0016*(1-n.child*.45)*_1(i-r.alaX*.5,t-(s-.0068-n.child*.0016),.0022,.0013)}function c0(e){let t=Math.abs(e);if(t>=1)return 0;let n=(1-t**2.2)**.55;return n*(1-.17*Math.exp(-((t/.085)**2)))+.07*Math.exp(-(((t-.22)/.075)**2))*n}function l0(e){let t=Math.abs(e);return t>=1?0:(1-t*t)**.62*(1+.05*Math.exp(-((t/.3)**2)))}function u0(e){return e<=0||e>=1?0:Math.sin(Math.PI*e**.85)**1.35}function d0(e,t,n,r){let i=r.mouthW,a=t-r.mouthY;if(Math.abs(e)>i*1.9||a>.03||a<-.03)return 0;let o=e/i,s=Math.abs(o),c=Math.max(0,1-s*s),l=0;l+=.0026*_1(e,a+8e-4,i*.95,.011);let u=r.lipUp*c0(o),d=r.lipLo*l0(o),f=.75+n.lips*.6;a>0&&u>1e-5&&(l+=.0024*f*c**.55*u0(a/u)*(1+.3*Math.exp(-((s/.25)**2)))),a<0&&d>1e-5&&(l+=.003*f*c**.45*u0(-a/d)),l+=28e-5*Math.exp(-(((a-u)/6e-4)**2))*c**.4,l-=.0034*V(1.06,.62,s)*Math.exp(-((a/9e-4)**2)),l-=.0011*_1(s-1.02,a/i,.09,.08),l+=7e-4*_1(Math.abs(e)-(i+.0068),a+.001,.004,.0065);let p=r.mouthY+r.lipUp*.9,m=Math.max(.004,r.noseBaseY-p),h=fg((t-p)/m),g=V(p-.0012,p+.0018,t)*V(r.noseBaseY+.0016,r.noseBaseY-.0022,t),_=H(.22*i,.0027,h);return l+=g*(8e-4*Math.exp(-(((Math.abs(e)-_)/.0015)**2))-5e-4*Math.exp(-((e/.0017)**2))),l-=(.0016+n.age*6e-4+Math.max(0,n.chin-.5)*.001)*_1(e,t-(r.mouthY-r.lipLo-.0036),i*.85,.0028)}function f0(e,t,n,r){let i=Math.abs(e),a=1-n.child,o=0;o+=(.0018+(n.female?0:.0018))*a*_1(i-r.eyeX*.92,t-(r.eyeY+.029),.024,.0085),o+=.0014*_1(e,t-(r.eyeY+.022),.013,.011),o-=.0048*_1(i-r.eyeX*1.02,t-(r.eyeY+.001),.021,.0155);let s=r.eyeY-.027+(n.cheekboneHeight-.5)*.016;o+=(.0014+n.cheeks*.005)*_1(i-(.045+n.width*.014),t-s,.019,.0145),o+=(.0024+n.child*.0045)*H(.75,2.1,n.cheekFullness)*_1(i-.037,t-(r.eyeY-.044),.017,.016),o-=a*(3e-4+n.cheeks*8e-4+n.age*.0012)*H(1.2,.15,n.cheekFullness)*(n.female?.6:1)*_1(i-.05,t-(r.mouthY+.008),.013,.014),o+=.0062*_1(e,t-(r.mouthY+.005),.032,.024);let c=H(.35,1.9,n.chin)*(1-n.child*.35),l=(.0125+n.jaw*.007)*H(.7,1.45,n.chinWidth);o+=(.0042+n.jaw*.005)*c*_1(e,t-r.chinY,l,.0115),o+=.0011*c*V(.45,1,n.chinWidth)*_1(i-l*.75,t-(r.chinY-.003),l*.45,.008);{let e=r.alaX+.004,s=r.noseBaseY+.004,c=r.mouthW+.0065,l=r.mouthY-.007,u=c-e,d=l-s,f=fg(((i-e)*u+(t-s)*d)/(u*u+d*d)),p=Math.hypot(i-(e+u*f),t-(s+d*f)),m=Math.sin(Math.PI*Math.min(1,f*1.1+.05));o-=(5e-4+n.age*.0014)*a*Math.exp(-((p/.0022)**2))*m;let h=(i-(e+u*f))*.8-(t-(s+d*f))*.6;o+=(6e-4+n.age*6e-4)*a*Math.exp(-(((p-.004)/.003)**2))*m*V(0,.002,h)}return o+=s0(e,t,n,r),o+=d0(e,t,n,r)}function p0(e,t,n,r,i,a){if(n<=0)return n;let o=n+f0(e,t,r,i)*V(0,.035,n);return o0(Math.abs(e),t,o,r,i,a)}var m0=class{yMap;kMap;constructor(e){let t=g1,n=[[t.chinY-.03,e.chinY-.03],[t.chinY,e.chinY],[t.mouthY-t.lipLo-.0036,e.mouthY-e.lipLo-.0036],[t.mouthY-t.lipLo,e.mouthY-e.lipLo],[t.mouthY-.0016,e.mouthY-7e-4],[t.mouthY+.0016,e.mouthY+7e-4],[t.mouthY+t.lipUp,e.mouthY+e.lipUp],[t.noseBaseY,e.noseBaseY],[t.noseTipY,e.noseTipY],[t.eyeY-t.eyeR,e.eyeY-e.eyeR],[t.eyeY,e.eyeY],[t.eyeY+t.eyeR,e.eyeY+e.eyeR],[t.browY,e.browY],[.215,.215]];this.yMap=new t0(n.map(e=>e[0]),n.map(e=>e[1]));let r=e.eyeX/t.eyeX,i=e.mouthW/t.mouthW,a=e.alaX/t.alaX,o=[[t.chinY-.03,1],[t.chinY,H(1,i,.4)],[t.mouthY-t.lipLo-.0036,i],[t.mouthY+t.lipUp+.002,i],[t.noseBaseY,a],[t.noseTipY,H(a,r,.3)],[t.eyeY-t.eyeR*1.4,r],[t.eyeY+t.eyeR*1.3,r],[t.browY+.01,H(r,1,.5)],[.215,1]];this.kMap=new t0(o.map(e=>e[0]),o.map(e=>Math.min(1.42,e[1])))}y(e){return this.yMap.at(e)}theta(e,t){return e*H(this.kMap.at(Math.max(g1.chinY-.03,Math.min(.215,t))),1,V(.75,1.3,Math.abs(e)))}};function h0(e){let t=Math.abs(e),n=t<=1?t*.32:.32+(t-1)/(Math.PI-1)*.18;return .5+Math.sign(e)*n}function g0(e){return(e+.03)/.3}function _0(e){let t=Math.abs(e-.5),n=t<=.32?t/.32:1+(t-.32)/.18*(Math.PI-1);return Math.sign(e-.5)*n}function ev(e){return e*.3-.03}let tv=g1.chinY-.022,nv=null;function rv(){if(nv)return nv;let e=g1,t=(e,t,n,r)=>V(t-r,t,e)*V(n+r,n,e),n=n=>{let r=.0036,i=(e,i,a,o)=>{r=Math.min(r,H(r,e,t(n,i,a,o)))};return i(.0022,e.eyeY+.014,e.browY+.012,.006),i(.00105,e.eyeY-.0125,e.eyeY+.0145,.004),i(.0013,e.noseBaseY-.002,e.noseTipY+.005,.003),i(.001,e.mouthY-e.lipLo-.004,e.mouthY+e.lipUp+.002,.003),i(65e-5,e.mouthY-.0022,e.mouthY+.0022,.0015),i(.0026,e.chinY-.012,e.mouthY,.004),r},r=Math.atan2(e.eyeX,.09),i=Math.atan2(e.eyeR*1.75,.09),a=(n,a)=>{let o=Math.abs(n),s=o<.85?H(.042,.075,V(.5,.85,o)):o<1.6?.14:.34,c=(e,t)=>{s=Math.min(s,H(s,e,t))};return c(.0118,t(a,e.eyeY-.0125,e.eyeY+.016,.006)*t(o,r-i,r+i,.06)),c(.0105,t(a,e.noseBaseY-.003,e.noseTipY+.008,.004)*t(o,0,Math.atan2(e.alaX+.008,.11),.05)),c(.016,t(a,e.noseTipY+.006,e.eyeY+.006,.006)*t(o,0,.09,.04)),c(.0098,t(a,e.mouthY-e.lipLo-.005,e.noseBaseY-.001,.003)*t(o,0,Math.atan2(e.mouthW*1.25,.1),.06)),c(.026,t(a,e.chinY-.015,e.browY+.015,.01)*t(o,0,.62,.1)),s},o=[],s=[];for(let e=.75;;){let t=H(H(.03,.075,V(.75,1.05,e)),.3,V(1.2,2.4,e));if(e+t*1.5>=Math.PI)break;e+=t,s.push(e)}s.push(Math.PI);let c=e=>{let t=[0],n=0;for(;;){let r=a(n,e);if(n+r>.75-Math.max(.022,r*.6))break;n+=r,t.push(n)}return t.push(.75,...s),[...t.slice(1).reverse().map(e=>-e),...t]},l=.215;for(;l>tv;)o.push({y:l,us:c(l)}),l-=n(l);return o.push({y:tv,us:c(tv)}),nv=o,o}let iv=/* @__PURE__ */ `body.pelvis.spine.neck.head.jaw.mouthL.mouthR.browL.browR.lids.eyeL.eyeR.belly.cloak.shL.elL.shR.elR.hipL.kneeL.hipR.kneeR.skFL.skKL.skFR.skKR.skBL.skBR.hairBack.hairL.hairR.lidsM.lidsE.wrL.fiL.fi2L.fmL.fm2L.frL.fr2L.fpL.fp2L.thL.th2L.wrR.fiR.fi2R.fmR.fm2R.frR.fr2R.fpR.fp2R.thR.th2R.anL.anR.elMidL.elMidR.kneeMidL.kneeMidR.cloakLow`.split(`.`),Y=Object.fromEntries(iv.map((e,t)=>[e,t])),av=1.568,ov=1.44,sv=1.16,cv=.915;function lv(e,t){let n=.92+e.build*.2,r=e.sex===`female`,i=t===`child`?0:t===`teen`?.6:1;return{w:n,female:r,shX:(r?.186:.2)*n,hipX:.085*n,mature:i}}let uv=new pg([[.06,.036],[.12,.04],[.3,.056],[.4,.053],[.46,.052],[.62,.064],[.8,.074],[.92,.08],[.9700000000000001,.07]]);function dv(e,t){let n=V(.112,.062,e.y);return n<=0?gv(e,t):t===1?[Y.kneeL,1-n,Y.anL,n]:[Y.kneeR,1-n,Y.anR,n]}function fv(e,t){let n=e.w,r=t===1?`L`:`R`,i=t===1?`elL`:`elR`,a=`wr${r}`,o=e=>[e.x*n,e.y*n,e.z*n],s={[a]:{parent:i,pos:[0,-.24499999999999988,0]}};a1.forEach((e,n)=>{let[i,c]=s1(n,t),l=`f${e.k}${r}`;s[l]={parent:a,pos:o(i)},s[`f${e.k}2${r}`]={parent:l,pos:o(c.clone().sub(i))}});let[c,l]=c1(t);return s[`th${r}`]={parent:a,pos:o(c)},s[`th2${r}`]={parent:`th${r}`,pos:o(l.clone().sub(c))},s}function pv(e,t){let n=(e,t,n)=>[e,t,n];return{body:{parent:null,pos:n(0,0,0)},pelvis:{parent:`body`,pos:n(0,.92,0)},spine:{parent:`pelvis`,pos:n(0,.05999999999999994,0)},neck:{parent:`spine`,pos:n(0,.53,0)},head:{parent:`neck`,pos:n(0,.05800000000000005,0)},jaw:{parent:`head`,pos:n(0,.088,0)},mouthL:{parent:`head`,pos:n(t.mouthW,t.mouthY,t.mouthZ)},mouthR:{parent:`head`,pos:n(-t.mouthW,t.mouthY,t.mouthZ)},browL:{parent:`head`,pos:n(t.eyeX,t.eyeY+.034,t.eyeZ+.01)},browR:{parent:`head`,pos:n(-t.eyeX,t.eyeY+.034,t.eyeZ+.01)},lids:{parent:`head`,pos:n(0,t.eyeY,t.eyeZ)},lidsM:{parent:`head`,pos:n(0,t.eyeY,t.eyeZ)},lidsE:{parent:`head`,pos:n(0,t.eyeY,t.eyeZ)},eyeL:{parent:`head`,pos:n(t.eyeX,t.eyeY,t.eyeZ)},eyeR:{parent:`head`,pos:n(-t.eyeX,t.eyeY,t.eyeZ)},belly:{parent:`spine`,pos:n(0,.09,.02)},cloak:{parent:`spine`,pos:n(0,.5,-.08)},cloakLow:{parent:`cloak`,pos:n(0,-.5,-.1)},hairBack:{parent:`spine`,pos:n(0,.57,-.16)},hairL:{parent:`spine`,pos:n(.12,.57,0)},hairR:{parent:`spine`,pos:n(-.12,.57,0)},shL:{parent:`spine`,pos:n(e.shX,.45999999999999996,0)},elL:{parent:`shL`,pos:n(0,-.28,0)},shR:{parent:`spine`,pos:n(-e.shX,.45999999999999996,0)},elR:{parent:`shR`,pos:n(0,-.28,0)},hipL:{parent:`pelvis`,pos:n(e.hipX,-.040000000000000036,0)},kneeL:{parent:`hipL`,pos:n(0,-.42,0)},hipR:{parent:`pelvis`,pos:n(-e.hipX,-.040000000000000036,0)},kneeR:{parent:`hipR`,pos:n(0,-.42,0)},elMidL:{parent:`shL`,pos:n(0,-.28,0)},elMidR:{parent:`shR`,pos:n(0,-.28,0)},kneeMidL:{parent:`hipL`,pos:n(0,-.42,0)},kneeMidR:{parent:`hipR`,pos:n(0,-.42,0)},skFL:{parent:`pelvis`,pos:n(e.hipX,-.040000000000000036,0)},skKL:{parent:`skFL`,pos:n(0,-.42,0)},skFR:{parent:`pelvis`,pos:n(-e.hipX,-.040000000000000036,0)},skKR:{parent:`skFR`,pos:n(0,-.42,0)},skBL:{parent:`pelvis`,pos:n(e.hipX,-.040000000000000036,0)},skBR:{parent:`pelvis`,pos:n(-e.hipX,-.040000000000000036,0)},anL:{parent:`kneeL`,pos:n(0,-.388,0)},anR:{parent:`kneeR`,pos:n(0,-.388,0)},...fv(e,1),...fv(e,-1)}}function X(e,t,n={}){let r=e.y,i=[],a=V(.95,1.08,r),o=V(1.52,1.6,r),s=1;if(n.belly!==!1&&t.female){let t=Math.exp(-(((r-1.07)/.13)**2))*V(-.03,.09,e.z)*Math.exp(-((e.x/.15)**2))*.95;t>.01&&(i.push(Y.belly,t),s-=t)}if(n.cloak){let e=n.cloak;i.push(Y.cloak,e*s),s*=1-e}if(n.skirt&&r<.9){let t=V(.9,.7,r),n=Math.hypot(e.x,e.z)||1,a=V(-.3,.35,e.z/n),o=V(-.55,.55,e.x/n),c=V(.62,.42,r);i.push(Y.pelvis,s*(1-t));let l=s*t;return i.push(Y.skFL,l*a*o*(1-c),Y.skKL,l*a*o*c),i.push(Y.skFR,l*a*(1-o)*(1-c),Y.skKR,l*a*(1-o)*c),i.push(Y.skBL,l*(1-a)*o,Y.skBR,l*(1-a)*(1-o)),i}return i.push(Y.pelvis,s*(1-a),Y.spine,s*a*(1-o),Y.neck,s*a*o),i}function mv(e,t){let n=V(0,t,e),r=V(0,t,-e);return[n,1-n-r,r]}function hv(e,t){let[n,r,i]=mv(e.y-sv,.065);return t===1?[Y.shL,n,Y.elMidL,r,Y.elL,i]:[Y.shR,n,Y.elMidR,r,Y.elR,i]}function gv(e,t){let[n,r,i]=mv(e.y-.46,.075),a=V(.86,.95,e.y);return t===1?[Y.pelvis,a*n,Y.hipL,n*(1-a),Y.kneeMidL,r,Y.kneeL,i]:[Y.pelvis,a*n,Y.hipR,n*(1-a),Y.kneeMidR,r,Y.kneeR,i]}function Z(e,t,n,r=new j){return r.set(e,t+av,n)}function _v(e){let t=K(e.skin),n=K(e.hair),r=n.r*.3+n.g*.55+n.b*.15;return{skin:t,skinDark:J(t,K(`#7a3a30`),.25),lip:gy(t,e.sex===`female`),hair:n,hairDark:q(n,.55),hairLight:J(n,K(`#fff3dc`),.22),brow:q(n,r>.35?.62:.85),beard:e.beardColour?K(e.beardColour):n,lash:J(q(n,.3),K(`#140c08`),.7),iris:K(e.eyes),tunic:K(e.tunic),trim:K(e.trim),legs:K(e.legs),accent:K(e.accent),linen:K(`#ece3cf`),leather:K(`#5a3a24`),leatherDark:K(`#35231a`),gold:K(`#d9a93e`)}}let ey=new j,ty=new j,ny=new j,ry=new j,iy=new j;function ay(e,t,n,r){let i=Math.sin(t)*Math.sin(e),a=Math.cos(t),o=Math.sin(t)*Math.cos(e),s=.077+n.width*.029+n.child*.007,c=.112-n.child*.006,l=a>0?.13:c*(.8+n.length*.44),u=o>0?.103:.113,d=V(.05,.6,o),f=2+1.7*V(.3,.92,-a)*d,p=2+H(.1,1.1,n.chinWidth)*V(.76,.88,-a)*d,m=Math.abs(i/s),h=Math.abs(o/u),g=p===2?Math.sqrt(m*m+h*h):(m**p+h**p)**(1/p),_=f===2?1/Math.sqrt(g*g+(a/l)**2):(g**f+Math.abs(a/l)**f)**(-1/f),v=i*_,y=a*_,b=o*_,x=Math.max(0,-y/c);if(v*=1-Math.exp(-(((y-.03)/.035)**2))*.045*(1-n.child),y<0){let e=Math.min(1,-y/l),t=Math.sqrt(Math.max(1e-4,1-e*e)),r=H(t,Math.min(t,.054/s),V(.52,.9,e));v*=H(r,sy(e,n,l),V(-.012,.03,b))/t}if(b>0){let e=Math.abs(i);b*=1-e*e*.12,b*=1+Math.exp(-(((x-.9)/.12)**2))*H(-.015,.13,n.chin)*Math.max(0,1-e*1.3)*(1-n.child*.15),b*=1+Math.exp(-(((y-.07)/.04)**2))*(n.forehead-.5)*.06*(1-e)}else b*=1+Math.max(0,y/.13)*.04-V(.1,.85,x)*.34;if(y<0){let e=cy(n,l),t=fg((b-e.gonZ)/(e.chinZ-e.gonZ)),r=H(e.gonY,e.chinY,t**1.1),i=V(0,H(.03,.012,n.jawAngle)*(1+n.child*1.2),r-y)*V(-.03,.005,b)*(.34+n.jawAngle*.14)*(1-n.child*.4);b>0&&(b*=1-i),v*=1-i*.5}return y<0&&(y*=1-Math.max(0,-o)*.25),r.set(v,y+.125,b)}let oy=/* @__PURE__ */ new WeakMap;function sy(e,t,n){let r=oy.get(t);if(!r||r.ry!==n){let e=/* @__PURE__ */ new Float32Array(1025);for(let r=0;r<=1024;r++)e[r]=dy(r/1024,t,n);r={ry:n,t:e},oy.set(t,r)}let i=Math.max(0,Math.min(1,e))*1024,a=Math.min(1023,Math.floor(i));return r.t[a]+(r.t[a+1]-r.t[a])*(i-a)}function cy(e,t){let n=H(.6,.68,e.jawAngle*.5+e.jaw*.5)-e.child*.04-e.age*.01;return{gonY:-t*n,gonZ:.012-e.jaw*.004,chinY:-t*.99,chinZ:.075+e.chin*.012,gonV:n}}function ly(e){return{Z:.975+(e.cheeks-.5)*.08*(1-e.child*.6),G:H(.5,.73,e.jaw)*(1-e.child*.06),C:H(.13,.3,e.chinWidth)*H(.88,1.12,e.jaw)}}function uy(e,t,n,r,i){let a=e*e,o=a*e;return(2*o-3*a+1)*t+(o-2*a+e)*n+(-2*o+3*a)*r+(o-a)*i}function dy(e,t,n){let{gonV:r}=cy(t,n),i=.2-(t.cheekboneHeight-.5)*.1,a=1-t.child,{Z:o,G:s,C:c}=ly(t),l=(t.cheekFullness-.5)*.07*a+t.child*.045-t.age*.015,u=(s-o)/(r-i)*.55,d=Math.min(s*.74,c/.6),f=e=>{if(e<=i){let t=e/i,n=-(i*i)/2,r=u*i-2*n-3*(o-1-n),a=o-1-n-r;return 1+n*t*t+a*t*t*t+r*t*t*t*t}if(e<=r){let t=r-i,n=(e-i)/t;return uy(n,o,u*t,s,-.22*t)+Math.sin(Math.PI*n)**2*l}if(e<=.93)return uy((e-r)/(.93-r),s,-.22*(.93-r),d,(d-s)*1.4);let t=(e-.93)/.06999999999999995;return d*Math.sqrt(Math.max(0,1-t*t))},p=Math.min(H(.13,.03,t.jawAngle)+t.child*.07,e*.8),m=0,h=0;for(let t=-4;t<=4;t++){let n=t/4,r=Math.cos(n*Math.PI/2)**2,i=e+n*p;m+=r*(i<0?1:i>1?0:f(i)),h+=r}let g=Math.max(0,1-Math.min(1,e)**2.6)**.55;return H(m/h,g,Math.min(1,t.child)*.8)}var fy=class{s;f;lids;warp;table=[];constructor(e,t){this.s=m1(e,t),this.f=h1(e,this.s),this.lids=n0(this.s,this.f),this.warp=new m0(this.f);let n=new j;for(let e=0;e<=70;e++)for(let t=0;t<=70;t++){let r=-1.35+2.7*e/70,i=.4+2.5*t/70;ay(r,i,this.s,n),this.table.push({x:n.x,y:n.y,z:n.z,theta:r,phi:i})}this.f.eyeZ=this.skullZ(this.f.eyeX,this.f.eyeY)-this.f.eyeR*1.06-.0027,this.f.mouthZ=this.frontZ(0,this.f.mouthY)}lastTheta=0;lastPhi=1.6;solve(e,t,n,r,i){let a=ty,o=ny,s=ry,c=1e-4;for(let l=0;l<i;l++){ay(n,r,this.s,a);let i=a.x-e,l=a.y-t;if(i*i+l*l<1e-14)return a.z<=0?NaN:(this.lastTheta=n,this.lastPhi=r,a.z);ay(n+c,r,this.s,o).sub(a).divideScalar(c),ay(n,r+c,this.s,s).sub(a).divideScalar(c);let u=o.x*s.y-s.x*o.y;if(Math.abs(u)<1e-8)return NaN;n=v.clamp(n-v.clamp((i*s.y-l*s.x)/u,-.1,.1),-1.5,1.5),r=v.clamp(r-v.clamp((o.x*l-o.y*i)/u,-.1,.1),.01,Math.PI-.01)}return ay(n,r,this.s,a),(a.x-e)**2+(a.y-t)**2>=1e-12||a.z<=0?NaN:(this.lastTheta=n,this.lastPhi=r,a.z)}skullZ(e,t){let n=this.solve(e,t,this.lastTheta,this.lastPhi,4);if(!Number.isNaN(n))return n;let r=1e9,i=this.table[0];for(let n of this.table){if(n.z<=0)continue;let a=(n.x-e)**2+(n.y-t)**2;a<r&&(r=a,i=n)}let a=this.solve(e,t,i.theta,i.phi,6);return Number.isNaN(a)?i.z:a}frontZ(e,t){return p0(e,t,this.skullZ(e,t),this.s,this.f,this.lids)}point(e,t,n){return ay(e,t,this.s,n),n.z=p0(n.x,n.y,n.z,this.s,this.f,this.lids),n}shell(e,t,n,r){return ay(e,t,this.s,r),ey.set(r.x,r.y-.12,r.z).normalize(),r.addScaledVector(ey,n)}phiAt(e,t,n){if(n!==void 0){let r=n;for(let n=0;n<6;n++){let n=ay(e,r,this.s,iy).y,i=(ay(e,r+1e-4,this.s,iy).y-n)/1e-4;if(!(i<-1e-4))break;let a=v.clamp((n-t)/i,-.15,.15);if(r-=a,Math.abs(a)<1e-7)return r}if(r>0&&r<Math.PI&&Math.abs(ay(e,r,this.s,iy).y-t)<1e-6)return r}let r=0,i=Math.PI,a=iy;for(let n=0;n<24;n++){let n=(r+i)/2;ay(e,n,this.s,a),a.y>t?r=n:i=n}return(r+i)/2}};let py=[.02,.5];function my(e,t,n){let r=e.x,i=e.y-av,a=e.z,o=Math.abs(r),s=V(t.mouthW*.8,t.mouthW*1.7,o),c=V(H(t.mouthY+35e-5,t.mouthY-.004,s),H(t.mouthY-35e-5,t.mouthY-.02,s),i)*V(-.04,.03,a)*(1-V(.06,.085,o)),l=Math.exp(-(((r-t.mouthW)/.012)**2+((i-t.mouthY)/.012)**2))*.8*V(0,.05,a),u=Math.exp(-(((r+t.mouthW)/.012)**2+((i-t.mouthY)/.012)**2))*.8*V(0,.05,a),d=n&&a>.03?a0(o,i,t,n):0,f=1-l-u;if(d<=0)return[Y.head,f*(1-c),Y.jaw,f*c,Y.mouthL,l,Y.mouthR,u];let p=0;for(;p<2&&d>hy[p+1];)p++;let m=(d-hy[p])/(hy[p+1]-hy[p]),h=[Y.head,Y.lidsE,Y.lidsM,Y.lids],g=p===0?f*(1-m):0;return[Y.head,g*(1-c),Y.jaw,g*c,Y.mouthL,l,Y.mouthR,u,h[p],p===0?0:(1-m)*f,h[p+1],m*f]}let hy=[0,.2,.55,1];function gy(e,t){let n=e.r*.3+e.g*.55+e.b*.15,r=K(t?`#b45a58`:`#a4605a`),i=(t?.5:.36)*H(.8,1,V(.04,.4,n));return J(q(e,H(.8,.88,V(.04,.4,n))),r,i)}function _y(e,t){let n=0x811c9dc5^t;for(let t of`${e.sex}|${e.skin}|${e.jaw}|${e.nose}|${e.browShape}|${e.eyeShape}`)n=Math.imul(n^t.charCodeAt(0),16777619);let r=n>>>0||1;return()=>(r=Math.imul(r^r>>>15,0x85ebca6b)>>>0,r=Math.imul(r^r>>>13,0xc2b2ae35)>>>0,(r=(r^r>>>16)>>>0)/4294967296)}function e2(e,t,n,r,i){let a=t.f,o=t.lids,s=t.warp,c=t.s.female,l=new j,u=((c?.55:.32)+(i===`child`?.3:0))*(.35+(r.cheekbones??.5)*1),d=gy(n.skin,c),f=K(`#ff8a80`),p=(e,t,n,r)=>Math.exp(-((e/n)**2+(t/r)**2)),m=e=>{let r=e.x,s=Math.abs(r),l=e.y-av;if(e.z<=0)return{c:n.skin,c2:d};let m=0;m+=u*.22*p(s-.041,l-(a.eyeY-.04),.021,.018),m+=u*.26*p(s-.044,l-(a.eyeY-.036),.034,.029),m+=(.16+u*.12)*p(r,l-a.noseTipY,.012,.009),m+=.1*p(r,l-a.chinY,.016,.012),m+=.06*p(r,l-(a.eyeY+.045),.04,.02);let h=n.skin.clone().multiply(new mi(1,1,1).lerp(f,Math.min(.6,m)*.6)),g=i===`child`?0:1,_=(.05+t.s.age*.08)*g*p(s-a.eyeX*.95,l-(a.eyeY-.017),.013,.006);c||(_+=.09*g*V(a.mouthY+.012,a.mouthY-.004,l)*V(.075,.02,s)*V(a.chinY-.03,a.chinY,l)),h.lerp(J(n.skinDark,K(`#7b7a86`),.3),Math.min(.3,_));let v=r0(s,l,a,o);if(v){v.e>(o.up(v.a)+o.lo(v.a))/2&&(h.lerp(n.skinDark,.1*V(o.crease+.003,0,v.dUp)),h.lerp(n.lash,.55*V(.0011,15e-5,v.dUp)*V(-.0012,-1e-4,v.dUp)*V(.003,0,v.dCorner)));let e=V(3e-4,-9e-4,v.d),t=Math.exp(-(((v.a- -.9600000000000001)/.13)**2));h.lerp(J(d,K(`#e8a09a`),.4),Math.max(e*.65,t*V(.0012,-4e-4,v.d)*.8))}return{c:h,c2:d}},h=e=>V(1.35,.85,Math.abs(e)),g=/* @__PURE__ */ new Map,_=(e,n)=>{let r=g.get(n);r===void 0&&(r=t.phiAt(0,n),g.set(n,r));let i=h(e);return i>0?H(r,t.phiAt(e,n,r),i):r},v=e=>z(-Math.PI,Math.PI,e),y=new j,b=new j,x=new j,S=[{us:[0],v:0,kind:0,yc:.215,frac:0}];for(let[e,t]of[[.3,14],[.55,22],[.78,30]])S.push({us:v(t),v:0,kind:0,yc:.215,frac:e});for(let e of rv())S.push({us:e.us,v:0,kind:1,yc:e.y,frac:0});for(let[e,t]of[[.04,72],[.08,72],[.12,68],[.17,64],[.23,58],[.3,50],[.39,42],[.5,34],[.64,26],[.82,14]])S.push({us:v(t),v:0,kind:2,yc:tv,frac:e});S.push({us:[0],v:0,kind:2,yc:tv,frac:1}),S.forEach((e,t)=>e.v=t);let C=S.findIndex((e,t)=>e.kind===1&&S[t+1]?.kind===1&&e.yc>g1.mouthY&&S[t+1].yc<=g1.mouthY),w=s.y(g1.mouthY),T=e=>V(a.mouthW*1.45,a.mouthW*1.05,Math.abs(e)),E=(e,n)=>{let r=S[e],i=s.y(r.yc);return e!==C&&e!==C+1?i:(t.point(n,_(n,i),l),H(i,w,T(l.x)))},D=new j;lg(e.skin,{rows:S,at:(e,n,r)=>{let i=S[n],a=s.theta(e,i.yc);if(i.kind===1){let e=E(n,a);t.point(a,_(a,e),l)}else{let e=_(a,s.y(i.yc));t.point(a,i.kind===0?i.frac*e:H(e,Math.PI,i.frac),l)}Z(l.x,l.y,l.z,r)},paint:(e,t,n)=>m(n),weights:(e,t,n)=>n===C||n===C+1?my(D.copy(e).setY(e.y+(n===C?6e-4:-6e-4)*T(e.x)),a,o):my(e,a,o),gap:(e,t)=>e===C&&Math.abs(t)<a.mouthW*1.02,normal:(e,n,r)=>{let i=S[n],a=s.theta(e,i.yc),o=i.kind===1?_(a,E(n,a)):i.kind===0?i.frac*_(a,s.y(i.yc)):H(_(a,s.y(i.yc)),Math.PI,i.frac);return o<.02||o>Math.PI-.02?!1:(t.point(a,o,y),t.point(a+2e-4,o,b).sub(y),t.point(a,o+2e-4,x).sub(y),r.crossVectors(b,x),r.lengthSq()>1e-18)},uv:(e,t)=>{let n=S[t],r=n.kind===1?n.yc:n.kind===0?n.yc+(1-n.frac)*.05:n.yc-n.frac*.03;return[h0(e),g0(r)]}}),s2(e,t,d),R(e.skin,{us:B(18),vs:z(1.43,1.6380000000000001,8),wrapU:!0,flip:!0,at:(e,n,r)=>{let i=c2(t.s,n);return r.set(Math.sin(e)*i,n,Math.cos(e)*i*1.02+l2(n))},paint:()=>({c:q(n.skin,.97),c2:d}),weights:e=>{let t=V(1.47,1.53,e.y),n=V(1.57,1.63,e.y);return[Y.spine,1-t,Y.neck,t*(1-n),Y.head,t*n]},uv:()=>py}),r2(e,t,n,i,d);let O=i===`elder`?20:10;for(let t of[-1,1]){let r=Z(t*a.eyeX,a.eyeY,a.eyeZ),i=t===1?Y.eyeL:Y.eyeR;R(e.eye,{us:B(36),vs:[0,.12,.24,.36,.46,.55,.62,.7,.8,.95,1.12,1.32,1.6,2,2.5,Math.PI],wrapU:!0,at:(e,t,n)=>{let i=t<.53?1+.055*Math.cos(t/.53*Math.PI*.5)**1.5:1,o=a.eyeR*i;return n.set(r.x+Math.sin(t)*Math.cos(e)*o,r.y+Math.sin(t)*Math.sin(e)*o,r.z+Math.cos(t)*o)},paint:()=>({c:n.iris}),weights:()=>[i,1],uv:(e,n)=>[O+Math.sin(n)*Math.cos(e)*t,Math.sin(n)*Math.sin(e)]})}let k=_y(r,11);for(let r of[-1,1]){let i=new j(r*a.eyeX,a.eyeY,a.eyeZ),s=(e,t,n,a=new j)=>a.set(i.x+r*Math.sin(e)*n,i.y+Math.cos(e)*Math.sin(t)*n,i.z+Math.cos(e)*Math.cos(t)*n),l=e=>my(Z(e.x,e.y,e.z,new j),a,o),u=[];for(let e=0;e<=10;e++){let t=H(-1,1.08,e/10);u.push(Z(...s(t,o.up(t)+.012,o.rho-5e-5).toArray()))}W(e.hair,new U(u,24),{radius:e=>{let t=hg(e,.08,.12)*(.55+.45*Math.sin(Math.PI*Math.min(1,e*1.15)));return[(c?78e-5:66e-5)*t,(c?5e-4:42e-5)*t]},paint:()=>({c:n.lash}),weights:e=>my(e,a,o),seg:5,steps:16});let f=(t,n,i,a,c,u,d)=>{let f=Math.cos(t),p=Math.sin(t),m=Math.cos(n),h=Math.sin(n),g=new j(r*p,f*h,f*m),_=new j(0,m,-h).multiplyScalar(a),v=new j(r*f,-p*h,-p*m),y=s(t,n,o.rho-1e-4),b=g.clone().multiplyScalar(.85).addScaledVector(_,.18).addScaledVector(v,c).normalize(),x=g.clone().multiplyScalar(.08).addScaledVector(_,1).addScaledVector(v,c*1.5).normalize(),S=y.clone().addScaledVector(b,i*.45),C=S.clone().addScaledVector(b.clone().add(x).normalize(),i*.35),w=C.clone().addScaledVector(x,i*.3),T=l(y);W(e.hair,new U([y,S,C,w].map(e=>Z(e.x,e.y,e.z)),8),{radius:e=>[u*(1-e*.85),u*(1-e*.85)],paint:()=>({c:d}),weights:()=>T,seg:3,steps:4})},p=c?30:18,m=0;for(let e=0;e<p;e++){e%3==0&&(m=(k()-.5)*.25);let r=(e+.2+k()*.6)/p,i=H(-.89,1.05,r),a=(c?.0038:.0025)*(.42+.58*Math.sin(Math.PI*Math.min(1,.1+r*.94)))*(.78+k()*.4)*(1-t.s.age*.25);f(i,o.up(i)+.018,a,1,(r-.42)*.75+m,(c?16e-5:13e-5)*(.85+k()*.3),n.lash)}let h=[];for(let e=0;e<=12;e++){let t=H(-1.01,1.08,e/12);h.push(Z(...s(t,o.lo(t)-.012,o.rho-2e-4).toArray()))}let g=J(J(n.skin,d,.3),n.skinDark,.15);W(e.skin,new U(h,24),{radius:e=>{let t=hg(e,.1,.1)*(.5+.5*Math.sin(Math.PI*e));return[48e-5*t,42e-5*t]},paint:()=>({c:g,c2:d}),weights:()=>[Y.head,1],uv:()=>py,seg:6,steps:18});let _=c?13:10,v=J(n.lash,n.skin,.3);for(let e=0;e<_;e++){let t=(e+.2+k()*.6)/_,n=H(-.68,1,t);f(n,o.lo(n)-.04,.0017*(.6+k()*.6)*(.6+.4*t),-1,(t-.35)*.7,1e-4,v)}}for(let i of[-1,1]){let o=_y(r,i===1?23:29),s=t.s.female?.004:0,c=(e,n=new j)=>{let i=H(a.eyeX-.022,a.eyeX+.029,e),o=a.eyeY+.022+r.browShape*.005+s*Math.sin(e*Math.PI*.9)+Math.sin(e*Math.PI)*(.001+r.browShape*.011)-e*.003+t.s.age*.0015*e;return n.set(i,o,0)},l=(t.s.female?.0024:.0034)*(1.3-r.browShape*.6)*(1-t.s.child*.15),u=e=>l*(1.15-e*.6)*hg(e,.14,.3),d=i===1?Y.browL:Y.browR,f=(e,n,r)=>Z(i*e,n,t.frontZ(e,n)+r),p=new j,m=new j,h=e=>{let t=c(Math.max(0,e-.01)),n=c(Math.min(1,e+.01));p.subVectors(n,t).normalize(),m.set(-p.y,p.x,0)};R(e.hair,{us:z(0,1,18),vs:[-1,-.5,0,.5,1],at:(e,t,n)=>{h(e);let r=c(e),i=r.x+m.x*t*u(e),a=r.y+m.y*t*u(e);return n.copy(f(i,a,4e-4*(1-t*t*.6)))},paint:(e,t)=>({c:J(n.brow,n.skin,.25+Math.abs(t)*.25+V(.75,1,e)*.2)}),weights:()=>[d,1],uv:(e,t)=>[t*.15,e*1.6],flip:i===1});let g=t.s.female?64:82;for(let r=0;r<g;r++){let a=o()**.9,s=(o()*2-1)*.95;h(a);let l=c(a),g=u(a);if(g<3e-4)continue;let _=l.x+m.x*s*g,v=l.y+m.y*s*g,y=H(1.25,.06,V(.02,.32,a))-s*.32+(o()-.5)*.3,b=p.x*Math.cos(y)-p.y*Math.sin(y),x=p.x*Math.sin(y)+p.y*Math.cos(y),S=(.0034+o()*.0022)*(a<.15?.75:1),C=(t.s.female?28e-5:34e-5)*(.8+o()*.4),w=new U([0,.5,1].map(e=>f(_+b*S*e,v+x*S*e,55e-5+Math.sin(e*Math.PI)*3e-4)),6),T=new j(-x*i,b,0).normalize();R(e.hair,{us:[-1,1],vs:[0,.34,.67,1],at:(e,t,n)=>w.point(t,n).addScaledVector(T,e*C*(1-t*.8)),paint:()=>({c:J(n.brow,n.hairDark,.25+o()*.15)}),weights:()=>[d,1],uv:(e,t)=>[e*.02+r*.13,t*.3],flip:i===-1})}}}function t2(e){return .0225-.0065*Math.cos(e)+5e-4*Math.sin(e)-.007*Math.cos(2*e)-.002*Math.sin(2*e)}function n2(e,t,n,r=.3){let i=e;for(;i<t-r*2;)i+=Math.PI*2;return V(t-r,t+r,i)*V(n+r,n-r,i)}function r2(e,t,n,r,i){let a=t.s,o=(r===`elder`?1.07:1)*(1-a.child*.06)*.94,s=(t.f.eyeY+t.f.noseBaseY)/2-.004,c=n.skin.clone().multiply(K(`#ffc4b4`)),l=(e,t)=>{let n=Math.exp(-((Math.atan2(Math.sin(e),Math.cos(e))/.75)**2)),r=(.0011+t*(.0016+.0034*Math.max(0,-Math.cos(e))))*(1-n*.6);return r-=.0042*(1-V(.16,.5,t))*(1-.35*n2(e,.6,2.2)),r+=.0024*Math.exp(-(((t-.6)/.1)**2))*n2(e,1,4.2),r+=.0015*Math.exp(-(((t-.56)/.09)**2))*n2(e,.45,1.25,.25),r-=9e-4*Math.exp(-(((t-.79)/.065)**2))*n2(e,.75,4.2),r+=.0019*Math.exp(-(((t-.95)/.06)**2))*n2(e,.3,4.5),r+=.0015*Math.exp(-(((t-.36)/.1)**2))*Math.exp(-(((e-.55)/.28)**2)),r+=.003*Math.exp(-(((t-.82)/.16)**2)-((Math.atan2(Math.sin(e),Math.cos(e))-.05)/.34)**2),r+=.002*Math.exp(-(((t-.62)/.1)**2)-((e-4.05)/.25)**2),r+=.0012*n2(e,4.35,5.35)*V(.4,.85,t)},u=[0,.1,.2,.3,.38,.45,.51,.56,.6,.64,.69,.74,.79,.84,.88,.92,.955,.985,1,1.06,1.13,1.24,1.42,1.66,2];for(let r of[-1,1]){let a=r*(Math.PI/2+.1),d=t.shell(a,t.phiAt(a,s),0,new j),f=-.12,p=new j(0,Math.cos(.26),-Math.sin(.26)),m=new j(0,Math.sin(.26),Math.cos(.26)),h=new j(r,0,0),g=m.clone().multiplyScalar(Math.cos(f)).addScaledVector(h,-Math.sin(f)),_=h.clone().multiplyScalar(Math.cos(f)).addScaledVector(m,Math.sin(f)),v=d.clone().addScaledVector(h,.0024).addScaledVector(m,.001),y=(e,t,n,r)=>{let i=t2(e)*o;return r.copy(v).addScaledVector(g,Math.cos(e)*i*t).addScaledVector(p,Math.sin(e)*i*t).addScaledVector(_,n),Z(r.x,r.y,r.z,r)};R(e.skin,{us:B(44),vs:u,wrapU:!0,flip:r===1,at:(e,t,n)=>{let r=l(e,1);if(t<=1)return y(e,t,l(e,t),n);if(t<=1.13){let i=(t-1)/.13;return y(e,1+Math.sin(i*Math.PI)*.035-i*.02,r-(1-Math.cos(i*Math.PI))*.0011,n)}let i=(t-1.13)/.87,a=t2(e)*o,s=.42*V(0,1,i),c=y(e,H(.98,.62,i),H(r-.0022,-.0085,i**.7),n),u=g.clone().multiplyScalar(a*s*(1-.5*Math.cos(e))),d=Z(v.x+u.x,v.y+u.y,v.z+u.z,new j).sub(Z(v.x,v.y,v.z,new j));return c.add(d)},paint:(e,t)=>{let r=V(.86,.96,Math.min(t,2.1-t)),a=n2(e,4.3,5.4)*V(.5,.9,Math.min(t,1)),o=t<1?1-.32*(1-V(.1,.45,t)):1;return{c:q(J(n.skin,c,Math.max(r*.75,a*.6,.2)),o),c2:i}},weights:()=>[Y.head,1],uv:()=>py})}}var i2=class e{tris=[];cells=/* @__PURE__ */ new Map;static CELL=.02;constructor(t,n){for(let r of t)for(let t=0;t<r.idx.length;t+=3){let i=[r.idx[t],r.idx[t+1],r.idx[t+2]].map(e=>[r.pos[e*3],r.pos[e*3+1],r.pos[e*3+2]]);if(i.some(e=>e[1]>n))continue;let a=this.tris.length/9;this.tris.push(...i[0],...i[1],...i[2]);let o=e.CELL,s=Math.floor(Math.min(i[0][0],i[1][0],i[2][0])/o),c=Math.floor(Math.max(i[0][0],i[1][0],i[2][0])/o),l=Math.floor(Math.min(i[0][1],i[1][1],i[2][1])/o),u=Math.floor(Math.max(i[0][1],i[1][1],i[2][1])/o);for(let e=s;e<=c;e++)for(let t=l;t<=u;t++){let n=`${e},${t}`,r=this.cells.get(n);r||this.cells.set(n,r=[]),r.push(a)}}}z(t,n){let r=this.cells.get(`${Math.floor(t/e.CELL)},${Math.floor(n/e.CELL)}`);if(!r)return null;let i=null,a=this.tris;for(let e of r){let r=e*9,o=a[r],s=a[r+1],c=a[r+3],l=a[r+4],u=a[r+6],d=a[r+7],f=(l-d)*(o-u)+(u-c)*(s-d);if(Math.abs(f)<1e-12)continue;let p=((l-d)*(t-u)+(u-c)*(n-d))/f,m=((d-s)*(t-u)+(o-u)*(n-d))/f;if(p<-1e-6||m<-1e-6||p+m>1+1e-6)continue;let h=p*a[r+2]+m*a[r+5]+(1-p-m)*a[r+8];(i===null||h>i)&&(i=h)}return i}};function a2(e){switch(e){case`shaved`:return .002;case`cropped`:return .007;case`curly`:return .019;case`short`:return .012;default:return .011}}function o2(e,t,n,r,i,a,o){let s=r.hairStyle,c=s===`temple_braids`?`long`:s===`crown_braid`?`bun`:s,l=r.sex===`female`,u=a2(c),d=i===`hood`||i===`veil`,f=c===`braid`||c===`twin_braids`||c===`bun`||c===`ponytail`||c===`half_up`,p=c===`long`||c===`wavy`||c===`shoulder`||c===`curly`||c===`bob`||c===`half_up`,m=i!==`none`&&i!==`band`,h=e=>{let t=Math.abs(e),n=(l?.197:.195)+(f?.004:0),r=l||f||p,i;return i=t<.5?n-(t/.5)**2*(r?.018:.01)+Math.sin(e*22)*.0015:t<1.2?H(n-(r?.018:.01),f||l?.14:.115,V(.5,1.2,t)):t<1.8?H(f||l?.14:.115,.148,V(1.25,1.5,t))-Math.exp(-(((t-1.78)/.12)**2))*.03:H(.12,c===`shaved`||c===`cropped`?.055:f?.018:.04,V(1.8,f?3.1:2.7,t)),p&&t>.9&&t<2.3&&(i-=.065*Math.sin((t-.9)/1.4*Math.PI)),f&&t>1.2&&t<2&&(i-=.02*Math.sin((t-1.2)/.8*Math.PI)),i},g=e=>{let t=0;for(let[n,r]of[[-.2,.12],[-.1,.22],[0,.32],[.1,.22],[.2,.12]]){let i=e+n;t+=h(Math.atan2(Math.sin(i),Math.cos(i)))*r}return t},_=c===`short`?.42:p||f?0:null,v=(e,t)=>{let n=u,r=Math.abs(e);if(1-t,c===`curly`?n*=1+.18*Math.sin(e*12+t*15)*Math.sin(t*20)*V(0,.2,t):c!==`shaved`&&(n*=1+.1*Math.sin(e*16+t*3)),c!==`shaved`&&c!==`cropped`&&(n*=1+.45*Math.sin(Math.min(1,t*1.6)*Math.PI)*(.6+.4*Math.cos(e))*(f?.4:1)),c===`short`&&(n*=1+.5*Math.exp(-(((e-.1)/.45)**2))*Math.sin(Math.min(1,t*1.3)*Math.PI)),p&&r>.9&&(n*=1+.5*t),f&&(n*=r<.6?1:r<1.9?.8:1+.5*Math.sin(Math.min(1,t*1.15)*Math.PI*.9)),_!==null&&c!==`shaved`){let r=Math.abs(e-_);n*=1-.45*Math.exp(-((r/.07)**2))*V(.75,.2,t)}let i=c===`shaved`?.1:f?.08:H(.25,.05,V(1.7,2.5,r)),a=V(1,H(.72,.55,V(1.7,2.5,r)*+!f),t)*(1-i)+i,o=H(u,n*a,V(0,.16,t));return m?Math.min(o,.0035):o},y=[];for(let e=0;e<=84;e++)y.push(-Math.PI+Math.PI*2*e/84);let b=/* @__PURE__ */ new Map;for(let e of y)b.set(e,t.phiAt(e,g(e)));let x=e=>b.get(e)??t.phiAt(e,g(e)),S=(e,t)=>{if(c===`shaved`)return q(J(J(n.hair,n.skin,.55),n.skin,V(.62,1.02,e)),1.75);let r=Math.exp(-(((e-.36)/.11)**2))*(.55+.45*Math.cos(t)),i=J(n.hairDark,n.hair,.55+Math.min(1,e*1.3)*.45);return i=J(i,n.hairLight,r*.5),_!==null&&(i=J(i,n.hairDark,Math.exp(-(((t-_)/.05)**2))*V(.75,.2,e)*.7)),C(t)?i:(i=J(i,n.skin,V(.86,1,e)*.3),e>1?J(i,q(J(n.skin,n.hairDark,.1),1.5),V(1,w,e)*.9):i)},C=e=>[`long`,`wavy`,`shoulder`,`bob`,`half_up`].includes(c)&&!d&&Math.abs(e)>.94,w=1.06,T=(e,t)=>t<=1||C(e)?Math.min(t,1):1+(t-1)*(.6+.22*Math.sin(e*9+.6)+.18*Math.sin(e*5+2.1)),E=new j;if(R(e.hair,{us:y,vs:[0,.04,.1,.18,.27,.36,.46,.56,.66,.75,.83,.9,.95,1,1.025,1.06],at:(e,n,r)=>{let i=T(e,n)*x(e),a=V(1,1.06,n);return t.shell(e,i,n<=1?v(e,n)+.0012:H(v(e,1)+.0012,6e-4,a),E),Z(E.x,E.y,E.z,r)},paint:(e,t)=>({c:S(t,e)}),weights:()=>[Y.head,1],uv:(e,t)=>c===`shaved`?[.31,.2]:[e*2.2,t*1.4]}),c!==`shaved`&&c!==`curly`&&!m){let r=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},i=[`long`,`wavy`,`shoulder`,`bob`,`half_up`,`curly`].includes(c),a=c===`cropped`?44:64,o=new j;for(let s=0;s<a;s++){let l=s%2,u=-Math.PI+(s+r(s)*.6)/a*Math.PI*2,d=Math.abs(u),p=V(1.9,2.6,d)*+!f,m=i&&d>.9?c===`half_up`?.95:.8:H(.93,c===`cropped`?1:1.05+r(s+9)*.05,p),h=l?.14+r(s+3)*.1:.03+r(s+5)*.05,g=(c===`short`?.35:.12)*(_!==null&&u<_?-1:1)*(.6+r(s+7)*.6),y=[];for(let e=0;e<=5;e++){let n=H(h,m,e/5),r=u+g*Math.sin(e/5*Math.PI*.5)*(1-n*.4),i=Math.min(n,1.06),a=n<=1?v(r,Math.min(n,1))*.92+.0012:.0012;t.shell(r,i*x(r),a,o),y.push(Z(o.x,o.y,o.z))}let b=J(J(n.hairDark,n.hair,.45+r(s+11)*.5),n.hairLight,r(s+13)>.75?.3:0),C=(c===`cropped`?.006:.009)+r(s+17)*.005;W(e.hair,new U(y,14),{radius:e=>[.0018*hg(e,.2,.6),C*(1-e*.8)*hg(e,.15,.6)],paint:e=>({c:J(J(b,n.hairLight,Math.exp(-(((e-.35)/.15)**2))*.18),S(Math.min(1,H(h,m,e)),u),V(.6,1,e)*(1-p)*.8)}),weights:()=>[Y.head,1],seg:5,steps:9})}}if(e.strands&&c!==`shaved`&&!m){let r=e=>{let t=Math.sin(e*91.7+47.3)*43758.5453;return t-Math.floor(t)},i=c===`cropped`?40:46;for(let a=0;a<i;a++){let o=-Math.PI+(a+r(a))/i*Math.PI*2,s=Math.abs(o);if(C(o)&&s>1.1)continue;let l=.13+r(a+3)*.08,u=.1+r(a+5)*.34,d=f?1+r(a+7)*.02:s>1.9?1.05+r(a+7)*.05:1+r(a+7)*.035,p=(c===`curly`?.5:c===`short`?.3:.12)*(_!==null&&o<_?-1:1)*(.5+r(a+9)*.8),m=.0014+r(a+11)*.0014,h=r(a+13)>.66;R(e.strands,{us:z(-1,1,3),vs:z(0,1,9),at:(e,n,r)=>{let i=H(u,d,n),s=o+e*l*(1-.25*n)+p*Math.sin(n*Math.PI*.5)*(1-i*.4)+(c===`curly`?Math.sin(n*9+a)*.06:0);return t.shell(s,i*x(s),v(s,Math.min(i,1))+.0016+m*(1-V(.8,1,n)*.7),E),Z(E.x,E.y,E.z,r)},paint:(e,t)=>{let i=Math.min(1,H(u,d,t));return{c:J(J(n.hairDark,n.hair,.6+r(a+15)*.4),h?n.hairLight:n.hairDark,(h?.13:.15)*V(.05,.4,t)*(1-i*.4))}},weights:()=>[Y.head,1],uv:(e,t)=>[(e+1)/2,t]})}}let D=e=>({c:J(J(n.hairDark,n.hair,.75),n.hairLight,Math.max(0,.5-Math.abs(e-.4))*.7)}),O=(n,r,i,a,o,s,c,l,u=1)=>{let d=t.shell(n,x(n)*r,v(n,r)*u+.001,new j),f=t.shell(i,x(i)*a,v(i,a)*u+l*.5,new j),p=t.shell(o,x(o)*s,l*.3+.001,new j),m=new U([Z(d.x,d.y,d.z),Z(f.x,f.y,f.z),Z(p.x,p.y,p.z)],12);W(e.hair,m,{radius:e=>[l*hg(e,.25,.7),c*(1-e*.55)*hg(e,.2,.5)],paint:e=>D(e),weights:()=>[Y.head,1],seg:7,steps:12})};if(c===`short`&&!m)for(let e=0;e<4;e++){let t=H(-.5,.3,e/3);O(t+.35,.3,t+.05,.78,t-.25,1.04,.022,u*.7)}if((c===`shoulder`||c===`long`||c===`wavy`||c===`bob`)&&!m)for(let e of[-1,1])for(let t=0;t<3;t++)O(e*(.1+t*.1),.22+t*.065,e*(.62+t*.17),.77+t*.035,e*(.94+t*.16),1.1+t*.025,.012+t*.0015,u*(.44+t*.04));if(c===`curly`&&!m){let r=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)};for(let i=0;i<154;i++){let a=i>=140,o=a?H(-.95,.95,(i-140)/13):-Math.PI+i*2.39996%(Math.PI*2),s=a?.95+r(i)*.05:.12+Math.sqrt((i+.5)/140)*.86+(r(i)-.5)*.04,c=.006+r(i+3)*.004,l=1.4+r(i+5)*.5,u=r(i+7)*Math.PI*2,d=[];for(let e=0;e<=14;e++){let n=e/14,r=u+n*l*Math.PI*2,i=c*(1-n*.35),a=o+Math.cos(r)*i/.085,f=Math.min(1.02,s+Math.sin(r)*i*5+n*.03),p=v(a,Math.min(f,1))*.74+.0016+Math.sin(r)*.0024+.0012,m=t.shell(a,x(a)*f,p,new j);d.push(Z(m.x,m.y,m.z))}let f=J(J(n.hairDark,n.hair,.5+r(i+11)*.45),n.hairLight,r(i+13)>.7?.22:0);W(e.hair,new U(d,24),{radius:e=>[.0026*hg(e,.12,.25),.0026*hg(e,.12,.25)],paint:e=>({c:J(f,n.hairLight,Math.max(0,Math.sin(e*Math.PI*2*l))*.12)}),weights:()=>[Y.head,1],seg:5,steps:16})}for(let r=0;r<18;r++){let i=-Math.PI+(r+.5)*Math.PI*2/18,a=[];for(let e=0;e<=8;e++){let n=.22+e/8*.7,o=i+Math.sin(n*12+r*.7)*.09,s=t.shell(o,x(o)*n,v(o,n)+.001,new j);a.push(Z(s.x,s.y,s.z))}W(e.hair,new U(a,20),{radius:e=>[.0035*hg(e,.18,.22),.002*hg(e,.18,.22)],paint:()=>({c:J(n.hair,n.hairLight,.14)}),weights:()=>[Y.head,1],seg:5,steps:12})}}let k=e=>{let t=V(0,-.13,e.y-av),n=e.z<-.07?Y.hairBack:e.x>0?Y.hairL:Y.hairR;return[Y.head,1-t,n,t]},A,ee=()=>{let t=/* @__PURE__ */ new Float32Array(6240),n=!1,r=(e,r,i)=>{let a=Math.floor((-.02-r)/.01);if(a<0||a>=52)return;let o=(Math.round(Math.atan2(e,i)/(Math.PI*2)*120)%120+120)%120,s=Math.hypot(e,i);s>t[a*120+o]&&(t[a*120+o]=s),n=!0};for(let t of[e.garment,e.metal,e.bare]){if(!t)continue;let e=t.pos,n=t.idx;for(let t=0;t+2<n.length;t+=3){let i=n[t]*3,a=n[t+1]*3,o=n[t+2]*3;if(Math.max(e[i+1],e[a+1],e[o+1])<1.028||Math.min(e[i+1],e[a+1],e[o+1])>1.548)continue;let s=Math.max(Math.hypot(e[a]-e[i],e[a+1]-e[i+1],e[a+2]-e[i+2]),Math.hypot(e[o]-e[i],e[o+1]-e[i+1],e[o+2]-e[i+2]),Math.hypot(e[o]-e[a],e[o+1]-e[a+1],e[o+2]-e[a+2])),c=Math.min(30,Math.max(1,Math.ceil(s/.012)));for(let t=0;t<=c;t++)for(let n=0;n<=c-t;n++){let s=t/c,l=n/c,u=1-s-l;r(e[i]*u+e[a]*s+e[o]*l,e[i+1]*u+e[a+1]*s+e[o+1]*l-av,e[i+2]*u+e[a+2]*s+e[o+2]*l)}}}if(!n)return null;{let e=/* @__PURE__ */ new Float32Array(6240);for(let n=0;n<120;n++){let r=0;for(let i=0;i<52;i++){let a=0;for(let e=-2;e<=2;e++)for(let r=-1;r<=1;r++){let o=i+r;o>=0&&o<52&&(a=Math.max(a,t[o*120+((n+e)%120+120)%120]))}r=Math.max(r,a),e[i*120+n]=r}}return e}},te=(e,t)=>{if(A===void 0&&(A=ee()),!A)return 0;let n=Math.min(51,Math.max(0,Math.floor((-.02-t)/.01))),r=(Math.round(e/(Math.PI*2)*120)%120+120)%120;return A[n*120+r]};if((c===`long`||c===`wavy`||c===`shoulder`||c===`bob`||c===`half_up`)&&!d){let i=c===`bob`?.005:c===`shoulder`?-.07:l?-.36:-.3,o=c===`shoulder`?2.1:2.2,s=z(-o,o,96),d=e=>(Math.sin(e*7.5)*.5+.5)**1.5,f=e=>(Math.sin(e*23+Math.sin(e*6.1)*1.4)*.5+.5)**1.6,p=e=>{let t=Math.sin(Math.floor(e*9+50)*91.7)*43758.5453;return t-Math.floor(t)},m=+(c===`wavy`||c===`half_up`),h=e=>{let t=V(.6,1.3,Math.abs(e));return(c===`bob`?.018+t*.008:c===`shoulder`?i:H(i,-.06,t))-d(e)*.016-Math.sin(e*4.3)*.01},g=/* @__PURE__ */ new Map,_=(e,n,i,o)=>{let s=Math.PI-e,l=H(.15,h(e),n),p=g.get(e);p===void 0&&(t.shell(s,t.phiAt(s,.125),0,E),p=Math.hypot(E.x,E.z),g.set(e,p));let _=Math.max(0,l-.125),y=p-_*_*6,b=Math.max(0,.06-l)*(.03+.45*Math.abs(Math.sin(s)))+(m?(.007*Math.sin(l*23+e*2)+.002*Math.sin(l*41-e))*V(.1,-.05,l):0),S=c===`shoulder`?V(.7,1,n)*(.006+d(e)*.004):0,C=c===`half_up`?V(.08,.5,n):1,w=(u*1.2+.005*d(e)+b+S)*C,T=c===`bob`,D=y+(i?w*.3:w)*(1-V(.82,1,n)*.6)-(T?b*.65*(i?.3:1):0);T&&(D-=.007*V(.72,1,n)),i||(D+=.0026*f(e)*V(.12,.4,n)*(1-V(.9,1,n)*.5));let O=V(0,c===`half_up`?.45:.2,n);if(O<1){let e=t.phiAt(s,l),n=v(s,e/x(s));t.shell(s,e,n-(i?.003:8e-4),E),D=H(Math.hypot(E.x,E.z),D,O)}let k=V(.055,.083,l)*V(.16,.135,l)*V(.85,.98,Math.abs(Math.sin(s))),A=.073+t.s.width*.029+(i?.015:.019);if(D=Math.max(D,H(D,A,k)),l<-.025){let e=(.18+Math.exp(-(((l+.125)/.075)**2))*.065)*a.w,t=r.outfit===`surcoat`||r.outfit===`gown`?.185:.16,n=te(s,l),o=n>0?n+(i?.006:.012):1/Math.sqrt((Math.sin(s)/e)**2+(Math.cos(s)/t)**2)+(i?.008:.014);D=Math.max(D,H(D,o,V(-.025,-.095,l)))}return o.set(Math.sin(s)*D,l+av,Math.cos(s)*D*(1+.03*O))},y=(e,t)=>{let r=.55+d(e)*.25+p(e)*.2;return J(J(n.hairDark,n.hair,H(.98,r,V(0,.4,t))),n.hairLight,f(e)*.22*V(.2,.45,t)*V(.95,.6,t))},b=[...s.map(e=>({u:e,inner:!1})),...[...s].reverse().map(e=>({u:e,inner:!0}))];R(e.hair,{us:b.map((e,t)=>t),vs:z(0,1,28),wrapU:!0,flip:!0,at:(e,t,n)=>{let r=b[Math.round(e)];return _(r.u,t,r.inner,n)},paint:(e,t)=>{let r=b[Math.round(e)];return r.inner?{c:q(n.hairDark,.8)}:{c:y(r.u,t)}},weights:e=>k(e),uv:(e,t)=>[b[Math.round(e)].u*3,t*3]});let S=c===`bob`?22:40,C=e=>{let t=Math.sin(e*78.233+12.9898)*43758.5453;return t-Math.floor(t)};for(let t=0;t<S;t++){let r=H(-o*.94,o*.94,(t+.15+C(t)*.7)/S),i=(c===`half_up`?.5:.3)+C(t+31)*.2,a=(c===`bob`?.012:.045)*C(t+57)*V(.6,.35,Math.abs(r)),s=[];for(let e=0;e<=12;e++){let n=H(i,1,e/12);_(r+Math.sin(n*5+t)*.012,n,!1,E);let a=Math.hypot(E.x,E.z)||1,o=.0025*V(0,.45,e/12);s.push(new j(E.x*(1+o/a),E.y,E.z*(1+o/a)))}if(a>.006){let e=s[s.length-1],t=s[s.length-2],n=e.clone().sub(t).normalize();for(let t of[.5,1]){let r=e.clone().addScaledVector(n,a*t);r.y=e.y-a*t,s.push(r)}}let l=C(t+91),u=J(J(n.hairDark,n.hair,.55+l*.4),n.hairLight,l>.78?.2:0),d=.005+C(t+7)*.004;W(e.hair,new U(s,24),{radius:e=>[.0014*V(0,.45,e)*hg(e,0,.3),d*(1-V(.55,1,e)*.85)*hg(e,0,.12)],paint:e=>{let t=J(u,n.hairLight,f(r)*.18*V(.15,.4,e)*V(.9,.55,e));return{c:J(y(r,H(i,1,Math.min(1,e*1.2))),t,V(.05,.5,e))}},weights:e=>k(e),seg:5,steps:20})}if(e.strands){let t=c===`bob`?26:c===`shoulder`?34:46;for(let r=0;r<t;r++){let i=H(-o*.97,o*.97,(r+C(r+201))/t),a=.13+C(r+203)*.09,s=(c===`half_up`?.45:.14)+C(r+205)*.26,l=V(.75,.35,Math.abs(i)),u=(c===`bob`?.012:c===`shoulder`?.02:.055)*(.45+C(r+207)*.55)*l,d=.0032+C(r+209)*.0028,f=C(r+211);_(i,s,!1,E);let p=E.y;_(i,1,!1,E);let m=Math.max(.05,p-E.y),h=m/(m+u);R(e.strands,{us:z(-1,1,3),vs:z(0,1,16),at:(e,t,n)=>{let c=H(s,1,Math.min(1,t/h)),l=Math.max(-o,Math.min(o,i+e*a*(1-.35*t)+Math.sin(c*5+r*1.3)*.018));_(l,c,!1,n);let f=Math.hypot(n.x,n.z)||1,p=1+d/f;return n.x*=p,n.z*=p,t>h&&(n.y-=(t-h)/(1-h)*u),n},paint:(e,t)=>{let r=H(s,1,Math.min(1,t/h));return{c:J(y(Math.max(-o,Math.min(o,i+e*a)),r),f>.7?n.hairLight:n.hairDark,(f>.7?.18:.12)*V(.1,.5,t))}},weights:e=>k(e),uv:(e,t)=>[(e+1)/2,t]})}}}let ne=(t,r,i,a,o=!1)=>{let s=new U(t,40),c=o?1:.93,l=i/3;for(let t=0;t<3;t++){let u=t*2*Math.PI/3,d=Math.max(36,i*7),f=new U(z(0,c,d).map(e=>{let t=e/c,n=r*(1-t*(o?0:.4)),i=o?1:1-.55*V(.82,1,t),a=2*Math.PI*l*t+u;return s.frame(e,n*.42*i*Math.sin(2*a),n*.62*i*Math.cos(a),new j).clone()}),d);W(e.hair,f,{radius:e=>{let t=r*(1-Math.min(1,e)*(o?0:.4))*.6;return[t*.8,t]},paint:e=>{let t=2*Math.PI*l*e+u,r=.5+.5*Math.sin(2*t);return{c:r>.5?J(n.hair,n.hairLight,(r-.5)*.7):J(n.hairDark,n.hair,.35+r*1.3)}},weights:a,seg:7,steps:d,uv:(e,n)=>[n+t,e*i]})}if(o)return;let u=s.point(c);G(e.hair,u,[r*.42,r*.32,r*.42],()=>({c:q(n.hairDark,.6)}),e=>a(e,c),8,5);let d=s.point(1).clone().sub(u).normalize(),f=new U([u,u.clone().addScaledVector(d,.022),u.clone().addScaledVector(d,.045)],8);W(e.hair,f,{radius:e=>{let t=r*(.42+.42*Math.sin(Math.min(1,e*1.25)*Math.PI*.62))*(1-e**4*.75)+.001;return[t*.8,t]},paint:e=>({c:J(n.hair,n.hairLight,e*.3)}),weights:e=>a(e,1),seg:8,steps:6})};if(c===`braid`&&!d&&ne([Z(0,.09,-.1),Z(.01,.02,-.125),Z(.015,-.1,-.14),Z(.012,-.24,-.15),Z(.01,-.34,-.15)],.021,10,e=>{let t=V(-.02,-.14,e.y-av);return t>0?[Y.head,1-t,Y.spine,t]:k(e)}),c===`twin_braids`&&!d)for(let e of[-1,1]){let t=a.shX*.72,n=.018,r=[Z(e*.075,.08,-.05),Z(e*.09,.02,-.03),Z(e*t,-.06,.03),Z(e*(t+.01),-.16,.08),Z(e*(t+.005),-.27,.095)];if(o){let e=new U(r,40);r=z(0,1,24).map(t=>{let r=e.point(t).clone();if(r.y<1.508){let e=-1/0;for(let t of[-.018,0,n])for(let i of[-1.5*n,-.5*n,.5*n,1.5*n])e=Math.max(e,o.z(r.x+t,r.y+i)??-1/0);e>-1/0&&(r.z=Math.max(r.z,e+n*1.05+.004))}return r})}ne(r,n,9,e=>{let t=V(.02,-.08,e.y-av);return[Y.head,1-t,Y.spine,t]})}if(c===`ponytail`&&!d){t.shell(Math.PI,t.phiAt(Math.PI,.105),.002,E);let r=Z(E.x,E.y,E.z+.014),i=r.clone().add(new j(0,-.023,-.027)),a=new U([r,i,Z(.008,-.08,-.195),Z(.014,-.21,-.22),Z(-.008,-.33,-.215)],40);W(e.hair,a,{radius:e=>{let t=.72+.28*Math.sin(Math.min(1,e*3)*Math.PI/2),n=(1-e)**.65;return[(.03*n+.002)*t,(.033*n+.002)*t]},paint:(e,t)=>({c:J(n.hairDark,n.hair,.72+Math.sin(t*7+e)*.16)}),weights:e=>k(e),seg:20,steps:28,uv:(e,t)=>[t*2,e*3]}),G(e.hair,i,[.027,.008,.028],()=>({c:n.accent}),()=>[Y.head,1],16,8)}if(s===`temple_braids`&&!d&&!m){let e=(e,n)=>(t.shell(e,t.phiAt(e,n),u*1.55+.004125,E),Z(E.x,E.y,E.z));for(let t of[-1,1])ne([e(t*.9,.172),e(t*1.35,.162),e(t*1.9,.146),e(t*2.45,.132),e(t*2.85,.122),e(t*3.02,.108),e(t*3.08,.088)],.0075,12,()=>[Y.head,1])}if(s===`crown_braid`&&!d&&!m){let e=[];for(let n=0;n<=28;n++){let r=Math.PI*.85-n/28*Math.PI*2.08,i=.17+.038*Math.cos(r);t.shell(r,t.phiAt(r,i),u*.9+.008,E),e.push(Z(E.x,E.y,E.z))}ne(e,.016,22,()=>[Y.head,1],!0)}if((c===`bun`||c===`half_up`)&&s!==`crown_braid`&&!d&&!m){let t=Z(0,.165,-.115),r=new mn(.42,0,0);G(e.hair,t,[.037,.034,.026],()=>({c:n.hairDark}),()=>[Y.head,1],14,9,r);let i=new rn().makeRotationFromEuler(r),a=[];for(let e=0;e<=52;e++){let n=e/52,r=n*Math.PI*2*2.35+.6,o=H(.036,.004,n**.9);a.push(new j(Math.cos(r)*o,Math.sin(r)*o*.94,-.007-.024*Math.sin(n*Math.PI*.5)).applyMatrix4(i).add(t))}let o=new U(a,120);for(let t=0;t<2;t++){let r=new U(z(0,1,110).map(e=>{let n=e*Math.PI*2*9+t*Math.PI;return o.frame(e,.0052*Math.sin(n),.0052*Math.cos(n),new j).clone()}),110);W(e.hair,r,{radius:e=>[.0078*hg(e,.03,.05),.0078*hg(e,.03,.05)],paint:(e,r)=>({c:J(J(n.hairDark,n.hair,.7+.3*Math.sin(e*57+t*3)),n.hairLight,.12+.1*Math.sin(r*3))}),weights:()=>[Y.head,1],seg:7,steps:84,uv:(e,n)=>[n*.4+t,e*9]})}}}function s2(e,t,n){let r=t.f;if(t.s.child>.9)return;let i=r.mouthW,a=r.mouthZ-.0016,o=e=>a-(e/(i*1.15))**2*.013,s=e=>{let t=V(r.mouthY+.002,r.mouthY-.002,e-av);return[Y.head,1-t,Y.jaw,t]},c=J(n,K(`#1a0b0a`),.82);G(e.skin,Z(0,r.mouthY-.003,a-.015),[-i*1.15,.013,.019],e=>({c:J(c,n,V(a-.01,a,e.z)*.25),c2:c}),e=>s(e.y),14,10);let l=J(n,K(`#b8505a`),.35);G(e.skin,Z(0,r.mouthY-.0062,a-.012),[i*.72,.0035,.011],(e,t)=>({c:q(l,.75+t.y*.25),c2:l}),()=>[Y.jaw,1],12,8);let u=K(`#ece2cc`),d=J(n,K(`#d0706a`),.4),f=(t,n,r,a)=>R(e.skin,{us:z(-1,1,40),vs:z(0,1,4),at:(e,s,c)=>{let l=e*i*.98,u=Math.abs(Math.cos(e*Math.PI*4))*35e-5*(s===1);return Z(l,H(t,n,s)+(a?-u:u),o(l)-r,c)},paint:(e,t)=>{let n=Math.exp(-((Math.sin(e*Math.PI*4)/.14)**2))*.35,r=q(u,1-n-V(.35,1,Math.abs(e))*.45);return r=J(r,d,V(.82,1,1-t)),{c:r,c2:r}},weights:()=>a?[Y.jaw,1]:[Y.head,1],uv:()=>py});f(r.mouthY+.0065,r.mouthY-.0024,0,!1),f(r.mouthY-.0062,r.mouthY+4e-4,.0016,!0)}function c2(e,t){let n=(t-1.43)/.23;return(e.female?.052:.062)*(1-e.child*.12)*(1.1-Math.sin(n*Math.PI)*.1-V(.45,.85,n)*.05)}let l2=e=>-.012+(e-1.43)/.23*.004;function u2(e){return e.beard===e.hair?{hair:e.hair,hairDark:e.hairDark,hairLight:e.hairLight}:{hair:e.beard,hairDark:q(e.beard,.55),hairLight:J(e.beard,K(`#fff3dc`),.22)}}function d2(e,t,n,r,i){if(r===`none`||r===`stubble`)return;let a=u2(n),o=t.f,s=J(a.hair,a.hairDark,.3),c=new j,l=r===`full`||r===`forked`||r===`braided`,u=r===`goatee`,d=r!==`moustache`,f=o.mouthW+(l?.009:.007),p=o.noseBaseY-.0016,m=o.mouthY+o.lipUp*.45,h=e=>d?H(.0012,.0075,e*e):H(.0016,.0105,e*e),g=(e,t)=>e*H(f*.5,f,Math.sqrt(t)),_=(e,t)=>{let n=Math.abs(e),r=(Math.sin(e*17+.3)*.6+Math.sin(e*29+1.1)*.4)*6e-4*V(.7,1,t),i=9e-4*Math.exp(-((e/.08)**2))*(1-t),a=(.0016*n*n+Math.sin(e*13+.9)*4e-4)*(1-t);return H(p-i-a,m-h(n),t)+r};if(R(e.hair,{us:z(-1,1,52),vs:[0,.06,.15,.3,.45,.6,.75,.88,.96,1],at:(e,n,r)=>{let i=g(e,n),a=_(e,n),o=Math.abs(e),s=.0034*(l?1.1:1)*Math.sin(Math.min(1,n*1.25)*Math.PI*.5)**.7*(1-.8*V(.85,1,n))*(1-o**4);return Z(i,a,t.frontZ(i,a)+9e-4+s,r)},paint:(e,t)=>{let r=Math.sin(e*23+.7)*.5+Math.sin(e*51)*.5;return{c:J(J(J(s,r>0?a.hairLight:a.hairDark,Math.abs(r)*.18),n.skin,Math.max(V(.16,0,t)*.8,V(.82,1,Math.abs(e))*.5)),a.hairLight,Math.exp(-(((t-.4)/.2)**2))*.12)}},weights:e=>my(e,o),uv:(e,t)=>[e*9-e*t*3,t*.35]}),r===`moustache`)return;let v=r===`short`?.0075:u?.011:.016,y=r===`short`?.006:r===`forked`?.05:u||r===`braided`?.026:.038,b=e=>{let t=Math.abs(e);return(t<.28?o.mouthY-.0085-(.28-t)*.012:t<.55?H(o.mouthY-.0085,o.mouthY+.002,V(.28,.55,t)):t<1.1?H(o.mouthY+.002,.08,V(.55,1.1,t)):H(.08,.13,V(1.1,1.5,t)))+(Math.sin(e*13+.4)*.5+Math.sin(e*23+1.3)*.3+Math.sin(e*41+2.1)*.2)*.0035*V(.42,.7,t)},x=e=>u?V(1,.4,Math.abs(e)):1,S=(e,n,i)=>{let a=u?e*H(.56,.2,V(.12,.85,n)):e,o=H(t.phiAt(a,b(a)),Math.PI*.93,n);t.point(a,o,c);let s=Math.abs(a),d=Math.cos(Math.min(s,Math.PI/2)),f=v*(.04+.96*V(0,.4,n))*(.6+.4*d)*(u?x(e):V(1.62,1.35,s)),p=new j(c.x,(c.y-.1)*.6,c.z).normalize();c.addScaledVector(p,f+H(7e-4,.0012,V(0,.2,n)));let m=1+(l?.14:.3)*(Math.sin(a*19+.7)*.6+Math.sin(a*37)*.4)*V(.75,1,n),h=y*V(.3,1,n)**1.3*(u?(1-e*e)**2:d**2)*m;return c.y-=h,c.z+=h*.35,r===`forked`&&(c.y-=h*.45*Math.abs(Math.sin(a*6))*d),Z(c.x,c.y,c.z,i)};if(R(e.hair,{us:u?z(-1,1,24):z(-1.62,1.62,48),vs:[0,.025,.06,.11,.17,...z(.25,1,9)],at:S,paint:(e,t)=>({c:J(J(s,n.skin,Math.max(V(.2,0,t)**.8*.9,u?(1-x(e))*.95:0)),a.hairLight,Math.exp(-(((t-.45)/.2)**2))*.25*Math.cos(e))}),weights:e=>my(e,o),uv:(e,t)=>[e*2,t]}),r!==`braided`)return;let C=.0105;for(let t of[-1,1]){let r=S(t*.16,.5,new j),a=[r.clone().add(new j(0,0,-.007))];for(let e=1;e<=5;e++){let n=r.y-e*.019,o=r.x-t*.0012*e,s=r.z+.004*e;if(i)for(let e of[-.0105,0,C])for(let t of[-.0105,0,C])s=Math.max(s,(i.z(o+e,n+t)??-1/0)+C+.004);a.push(new j(o,n,s))}f2(e,n,a,C,e=>{let t=V(1.5330000000000001,1.493,e.y);return t>0?[Y.jaw,1-t,Y.spine,t]:my(e,o)})}}function f2(e,t,n,r,i){let a=u2(t),o=new U(n,30),s=J(a.hair,a.hairDark,.3);for(let t=0;t<3;t++){let n=t*2*Math.PI/3,c=new U(z(0,.84,40).map(e=>{let t=e/.84,i=r*(1-t*.35)*(.7+.3*V(0,.15,t)),a=2*Math.PI*(7/3)*t+n;return o.frame(e,i*.42*Math.sin(2*a),i*.62*Math.cos(a),new j).clone()}),40);W(e.hair,c,{radius:e=>{let t=r*(1-Math.min(1,e)*.35)*.6*(.7+.3*V(0,.15,e));return[t*.8,t]},paint:e=>{let t=.5+.5*Math.sin(2*(2*Math.PI*(7/3)*e+n));return{c:t>.5?J(s,a.hairLight,(t-.5)*.6):J(a.hairDark,s,.35+t*1.3)}},weights:i,seg:6,steps:40,uv:(e,n)=>[n+t,e*7]})}let c=o.point(.84),l=o.point(1).sub(c).normalize(),u=K(`#a8803c`);W(e.metal,new U([c.clone().addScaledVector(l,-.006),c.clone().addScaledVector(l,.003)],4),{radius:()=>[r*.5,r*.5],paint:(e,t)=>({c:q(u,.8+.3*Math.cos(t))}),weights:e=>i(e),seg:10,steps:3});let d=new U([c,c.clone().addScaledVector(l,.012),o.point(1)],6);W(e.hair,d,{radius:e=>{let t=r*(.35+.3*Math.sin(Math.min(1,e*1.3)*Math.PI*.6))*(1-e**3*.8)+6e-4;return[t*.8,t]},paint:e=>({c:J(s,a.hairLight,e*.25)}),weights:e=>i(e),seg:7,steps:5})}let p2=new pg([[cv,.027],[.995,.035],[1.0999999999999999,.042],[sv,.042],[1.22,.046]]),m2=e=>H(.76,.92,V(cv,.9850000000000001,e)),h2=e=>V(.9600000000000001,.901,e),g2=(e,t)=>Math.sign(Math.cos(e))*Math.abs(Math.cos(e))**(2/t),_2=(e,t)=>Math.sign(Math.sin(e))*Math.abs(Math.sin(e))**(2/t);function e4(e,t,n){let r=n.skin,i=J(r,K(`#c07060`),.14),a=J(r,K(`#d08a78`),.1),o=J(r,K(`#f4dcd2`),.36),s=J(o,K(`#ffffff`),.14),c=t.w,l=p1(),u=l1,d=l.positions,f=l.normals,p=d.length/3,m=a1.map((e,t)=>s1(t,1)),h=c1(1),g=new j(1,0,0),_=new j(.45,0,.9).normalize();for(let n of[1,-1]){let v=n===1?`L`:`R`,y=n*t.shX,b=[];b[u.el]=n===1?Y.elL:Y.elR,b[u.wr]=Y[`wr${v}`],a1.forEach((e,t)=>{b[u.finger[t]]=Y[`f${e.k}${v}`],b[u.finger2[t]]=Y[`f${e.k}2${v}`]}),b[u.th]=Y[`th${v}`],b[u.th2]=Y[`th2${v}`];let x=e.skin,S=x.vertexCount,C=new j,w=new j,T=new j;for(let e=0;e<p;e++){C.set(d[e*3],d[e*3+1],d[e*3+2]),w.set(f[e*3],f[e*3+1],f[e*3+2]);let p=r,v=w.x,S=-w.x,E=-1,D=(e,t,n,r)=>{let i=T.copy(t).sub(e),a=i.length();i.divideScalar(a);let o=C.clone().sub(e),s=o.dot(i)/a,c=o.addScaledVector(i,-o.dot(i)),l=c.length();return s<.3||s>1.02||l<n*.55||l>n*1.6?-1:c.divideScalar(l).dot(r)>.72?s:-1};for(let e=0;e<4&&E<0;e++)E=D(m[e][2],m[e][3],a1[e].r*.8,g);E<0&&(E=D(h[2],h[3],.0085,_)),E>=0?p=E>.93?s:E<.36?J(r,i,.7):o:v>.3&&C.y<-.06&&C.y>-.09?p=J(r,i,V(-.06,-.077,C.y)*.6):S>.35&&C.y<-.004&&C.y>-.085&&(p=a);let O=n*C.x*c,k=C.z*c,A=.915+C.y*c,ee=V(-.02,.006,C.y),te=n*w.x,ne=w.y,re=w.z;if(ee>0){let e=p2.at(A)*t.w*1.012,n=e*m2(A),r=Math.hypot(O/n,k/e)||1;O=H(O,O/r,ee),k=H(k,k/r,ee);let i=O/(n*n),a=k/(e*e),o=Math.hypot(i,a)||1;te=H(te,i/o,ee),ne=H(ne,0,ee),re=H(re,a/o,ee);let s=Math.hypot(te,ne,re)||1;te/=s,ne/=s,re/=s}x.pos.push(y+O,A,k),x.nrm.push(te,ne,re),x.col.push(p.r,p.g,p.b),x.col2.push(p.r,p.g,p.b),x.kind.push(0),x.uv.push(py[0],py[1]);let ie=h2(.915+C.y*c),ae=[b[u.el],1-ie];for(let t=0;t<4;t++){let n=l.skinWeight[e*4+t];n>0&&ae.push(b[l.skinIndex[e*4+t]],n*ie)}rg(x,ae)}let E=l.indices;for(let e=0;e<E.length;e+=3)n===1?x.idx.push(S+E[e],S+E[e+1],S+E[e+2]):x.idx.push(S+E[e],S+E[e+2],S+E[e+1])}}function t4(e,t,n,r,i,a,o){let s=t.w;for(let c of[1,-1]){let l=c*t.hipX,u=a?.9600000000000001:.6000000000000001,d=new pg([[.06,.036],[.12,.04],[.3,.056],[.4,.053],[.46,.052],[.62,.064],[.8,.074],[.92,.08],[.9700000000000001,.07]]),f=z(.38,.54,12),p=(a?[.06,.12,.2,.28,.36,...f,.56,.64,.72,.8,.86,u]:[.06,.12,.2,.28,.36,...f.filter(e=>e<u-.01),u]).sort((e,t)=>e-t);R(e.garment,{us:B(12),vs:p,wrapU:!0,flip:!0,at:(e,t,n)=>{let r=d.at(t)*(t>.5?s:1),i=1+(t<.16?.05*Math.sin(e*5+t*90):0);return n.set(l+Math.sin(e)*r*i-(t>.5?c*.004:0),t,Math.cos(e)*r*1.05*i+(t<.4&&t>.12?-.006:0))},paint:()=>({c:o,kind:i}),weights:e=>dv(e,c)}),a&&c===1&&R(e.garment,{us:B(16),vs:z(.8,1,4),wrapU:!0,flip:!0,at:(e,t,n)=>{let r=V(.8,.9,t),i=H(.12,.165,r)*s;return n.set(Math.sin(e)*i,t,Math.cos(e)*H(.08,.12,r)*s)},paint:()=>({c:o,kind:i}),weights:()=>[Y.pelvis,1]});let m=r===`tall_boots`?.42:r===`boots`?.3:.1,h=r===`bare`,g=h?n.skin:r===`poulaines`?n.leatherDark:r===`tall_boots`?K(`#2a1d16`):n.leather,_=new pg([[.02,.046],[.1,.044],[.2,.058],[.3,.064],[.42,.06]]);if(r!==`shoes`&&r!==`poulaines`&&!h){R(e.shoes,{us:B(12),vs:z(.03,m,6),wrapU:!0,flip:!0,at:(e,t,n)=>{let r=_.at(t)+.004;return n.set(l+Math.sin(e)*r,t,Math.cos(e)*r*1.06-.004)},paint:(e,t)=>({c:t<.045?q(g,.6):g,kind:L.leather}),weights:e=>dv(e,c)});let t=J(g,K(`#a07048`),.35);R(e.shoes,{us:B(12),vs:[m-.065,m-.05,m-.01,m+.008,m+.002,m-.02],wrapU:!0,flip:!0,at:(e,t,n)=>{let r=(t-(m-.065))/.07,i=_.at(m)+.012+Math.sin(Math.max(0,Math.min(1,r))*Math.PI)*.004+(Math.cos(e)>.6?.004:0);return n.set(l+Math.sin(e)*i,t,Math.cos(e)*i*1.06-.004)},paint:()=>({c:t,kind:L.leather}),weights:e=>dv(e,c)})}let v=r===`poulaines`,y=v?.2:.138,b=new pg(v?[[0,.018],[.08,.029],[.3,.033],[.55,.039],[.68,.04],[.82,.028],[.93,.013],[1,.004]]:[[0,.016],[.06,.028],[.25,.032],[.5,.037],[.7,.044],[.82,.041],[.92,.031],[.98,.016],[1,.006]]),x=new pg(v?[[0,.04],[.06,.078],[.22,.1],[.42,.088],[.6,.058],[.8,.036],[1,.024]]:[[0,.04],[.06,.078],[.25,.104],[.45,.09],[.66,.062],[.85,.05],[.96,.038],[1,.03]]),S=e=>V(.86,1,e)*(v?.022:.01),C=e=>-.064+(y- -.064)*e,w=e=>l+c*.006*e,T=z(0,1,18);R(e.shoes,{us:B(16),vs:T,wrapU:!0,flip:!0,at:(e,t,n)=>{let r=.012+S(t),i=Math.max(r+.01,x.at(t)+S(t)*.5),a=(r+i)/2,o=(i-r)/2,s=Math.cos(e),c=s<0?g2(e,4):g2(e,2),l=_2(e,s<0?4:2),u=Math.sqrt(Math.max(0,1-((t-.5)/.5)**6));return n.set(w(t)+l*b.at(t)*u,a+c*o*Math.max(.35,u),C(t))},paint:(e,t)=>h?{c:Math.cos(e)<-.6?q(g,.92):g,kind:L.leather}:{c:Math.cos(e)<-.6?q(g,.75):t>.82&&Math.cos(e)>.3?q(g,1.08):g,kind:L.leather},weights:e=>dv(e,c)});let E=r===`boots`||r===`tall_boots`?.012:0;R(e.shoes,{us:B(16),vs:T,wrapU:!0,flip:!0,at:(e,t,n)=>{let r=Math.sqrt(Math.max(0,1-((t-.5)/.5)**8)),i=E*(1-V(.24,.3,t)),a=.014+S(t)+i*.2,o=S(t)*.9,s=Math.cos(e),c=s>0?a:o-(s<-.2?i:0);return n.set(w(t)+_2(e,6)*(b.at(t)+.004)*r,c,C(t)+(t<.02?-.003:0))},paint:()=>h?{c:q(g,.85),kind:L.leather}:{c:q(g,.45),kind:L.leather},weights:e=>dv(e,c)}),(r===`shoes`||r===`poulaines`)&&R(e.shoes,{us:B(14),vs:[.05,.075,.1],wrapU:!0,flip:!0,at:(e,t,n)=>{let r=.043+(t-.05)*.1;return n.set(l+Math.sin(e)*r,t,Math.cos(e)*r*1.08-.008)},paint:()=>({c:g,kind:L.leather}),weights:e=>dv(e,c)})}}function n4(e,t,n){let r=n.skin,i=J(r,K(`#efc2b2`),.22),a=J(r,K(`#c07060`),.12),o=J(r,K(`#f2d4c8`),.32),s=Math.sqrt(t.w),c=new pg([[0,.014],[.06,.027],[.2,.034],[.32,.034],[.5,.032],[.7,.038],[.86,.042],[.95,.04],[1,.03]]),l=new pg([[0,.03],[.07,.056],[.2,.084],[.32,.082],[.55,.06],[.78,.038],[.92,.03],[1,.024]]);for(let n of[1,-1]){let u=n*t.hipX,d=e=>dv(e,n),f=e=>-.06+.154*e;R(e.feet,{us:B(20),vs:z(0,1,20),wrapU:!0,flip:!0,at:(e,t,r)=>{let i=Math.cos(e),a=Math.sin(e),o=-a*n>0,d=Math.sqrt(Math.max(0,1-((t-.5)/.5)**6)),p=.004;o&&i<0&&(p+=.011*Math.abs(a)*Math.sin(Math.PI*Math.min(1,Math.max(0,(t-.2)/.5))));let m=l.at(t)*(o?1.04:.96),h=(p+m)/2,g=(m-p)/2,_=i<0?g2(e,3.6):g2(e,2.1),v=_2(e,i<0?3.6:2.1);return r.set(u+n*.004*t+v*c.at(t)*s*d,h+_*g*Math.max(.3,d),f(t))},paint:(e,t)=>({c:Math.cos(e)<-.55?i:t>.82&&Math.cos(e)>.4?J(r,a,.5):r}),weights:d,uv:()=>py});for(let[t,i]of[{x:-.0235,z:.082,L:.033,r:.0112},{x:-.0065,z:.084,L:.027,r:.0078},{x:.0075,z:.08,L:.024,r:.0074},{x:.0195,z:.073,L:.021,r:.007},{x:.0305,z:.063,L:.017,r:.0066}].entries()){let c=u+n*i.x*s,l=i.r*s,f=i.z,p=i.L,m=n*(t-1)*.0012,h=[new j(c,.022,f-.02),new j(c,.019,f),new j(c+m*.5,.017,f+p*.5),new j(c+m,l*.95+.001,f+p)];W(e.feet,new U(h,14,new j(0,1,0)),{radius:e=>{let n=H(1,.94,e)*hg(e,.02,.42)**.8*(1+.05*Math.exp(-(((e-.5)/.08)**2)));return[l*n*.8,l*n*(t===0?1.1:1)]},paint:(e,t)=>({c:e>.7&&e<.97&&Math.cos(t)>.6?o:e>.44&&e<.56&&Math.cos(t)>.5?J(r,a,.4):r}),weights:d,seg:8,steps:9,uv:()=>py})}}}function r4(e,t,n,r){for(let i of[1,-1]){let a=i*t.shX,o=p2;R(e.skin,{us:B(14),vs:[.895,.907,cv,...[.../* @__PURE__ */ new Set([...z(.935,r,9),...z(1.0799999999999998,Math.min(r,1.24),12).filter(e=>e<r-.005)])].sort((e,t)=>e-t)],wrapU:!0,flip:!0,at:(e,n,r)=>{let i=o.at(Math.max(cv,n))*t.w*(1-.4*V(.913,.895,n));return r.set(a+Math.sin(e)*i*m2(n),n,Math.cos(e)*i)},paint:()=>({c:n.skin}),weights:e=>{let t=h2(e.y);return t<=0?hv(e,i):[i===1?Y.elL:Y.elR,1-t,i===1?Y.wrL:Y.wrR,t]},uv:()=>py})}}let i4={jaw:.5,nose:.5,female:!0,child:0,width:.5,length:.5,cheeks:.5,age:0,lips:.5,eyeShape:.5,brow:.5,jawAngle:.5,chin:.5,chinWidth:.5,noseWidth:.5,noseBridge:.5,noseTip:.5,cheekFullness:.5,cheekboneHeight:.5,forehead:.5};function a4(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x7fffffff);return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296}var o4=class{pts;w;k;lens=[];total=0;box;constructor(e,t,n){this.pts=e,this.w=t,this.k=n;for(let t=0;t+1<e.length;t++){let n=Math.hypot(e[t+1][0]-e[t][0],e[t+1][1]-e[t][1]);this.lens.push(n),this.total+=n}let r=t*3;this.box=[Math.min(...e.map(e=>e[0]))-r,Math.max(...e.map(e=>e[0]))+r,Math.min(...e.map(e=>e[1]))-r,Math.max(...e.map(e=>e[1]))+r]}at(e,t,n=.25){let r=this.box;if(e<r[0]||e>r[1]||t<r[2]||t>r[3])return 0;let i=1e9,a=0,o=0,s=this.pts;for(let n=0;n+1<s.length;n++){let r=s[n][0],c=s[n][1],l=s[n+1][0]-r,u=s[n+1][1]-c,d=fg(((e-r)*l+(t-c)*u)/(l*l+u*u||1)),f=Math.hypot(e-(r+l*d),t-(c+u*d));f<i&&(i=f,a=(o+d*this.lens[n])/(this.total||1)),o+=this.lens[n]}return i>this.w*3?0:Math.exp(-((i/this.w)**2))*V(0,n,a)*V(1,1-n,a)*this.k}};function s4(e,t){let n=g1,r=n0(i4,n),i=new Uint8Array(e*e*4),a=n.mouthW,o=n.eyeX+r.rho*Math.sin(1.1),s=[];for(let e=0;e<4;e++){let t=.55-e*.36,r=.0105-Math.abs(e-1.3)*.0016,i=o+.0018,a=n.eyeY+.0012-e*.0012;s.push(new o4([[i,a],[i+Math.cos(t)*r*.5,a+Math.sin(t)*r*.5+6e-4],[i+Math.cos(t)*r,a+Math.sin(t)*r]],36e-5,.6))}for(let e=0;e<3;e++){let t=n.browY+.021+e*.0105,r=[];for(let n=0;n<=8;n++){let i=-.042+.084*n/8;r.push([i,t+Math.cos(i*60)*.0012-i*i*.9+Math.sin(i*140+e)*4e-4])}s.push(new o4(r,55e-5,.65-e*.1))}s.push(new o4([[.0042,n.eyeY+.011],[.0047,n.eyeY+.02],[.0058,n.eyeY+.029]],34e-5,.38)),s.push(new o4([[n.alaX+.0035,n.noseBaseY+.0055],[n.alaX+.0068,n.noseBaseY-.002],[a+.0045,n.mouthY-.002],[a+.0068,n.mouthY-.008]],85e-5,.45)),s.push(new o4([[a+.0012,n.mouthY-.0016],[a+.0026,n.mouthY-.008],[a+.004,n.mouthY-.0145]],55e-5,.38));for(let[e,t]of[[.0062,.7],[.0092,.4]]){let i=[];for(let t=0;t<=8;t++){let a=-.91+1.81*t/8,o=r.lo(a)-e/r.rho;i.push([n.eyeX+Math.sin(a)*r.rho,n.eyeY+Math.cos(a)*Math.sin(o)*r.rho])}s.push(new o4(i,45e-5,t))}for(let e of[.0036,.0074,.0112]){let t=n.mouthY+n.lipUp*c0(e/a)+4e-4;s.push(new o4([[e,t],[e+3e-4,t+.0022+e*.1]],22e-5,.12))}let c=[];for(let e=0;e<=12;e++){let t=-1.06+.18+1.86*e/12,i=r.up(t)+r.crease/r.rho;c.push([n.eyeX+Math.sin(t)*r.rho,n.eyeY+Math.cos(t)*Math.sin(i)*r.rho])}let l=new o4(c,55e-5,.32),u=new Float64Array(e);for(let t=0;t<e;t++)u[t]=_0((t+.5)/e);i.fill(0);for(let e=0;e<i.length;e+=4)i[e]=255;for(let o=0;o<e;o++){let c=ev((o+.5)/e);if(!(c<=-.03||c>=.25))for(let d=0;d<e;d++){let f=u[d];if(Math.abs(f)>=1.3)continue;let p=(o*e+d)*4,m=1,h=0,g=0,_=0,v=Math.abs(f);{let e=t(f,c),i=Math.abs(e),u=e/a,p=Math.abs(c-n.mouthY)<.022&&i<a*1.7,y=p?n.mouthY+n.lipUp*c0(u):0,b=p?n.mouthY-n.lipLo*l0(u):0;if(p){if(Math.abs(u)<1.05){(h=Math.min(V(y+22e-5,y-18e-5,c),V(b-25e-5,b+2e-4,c))*V(1.02,.94,Math.abs(u)))>0&&(m*=1-h*(.05*Math.abs(Math.sin(e*2100+Math.sin(e*600)*1.5))**6+.12*Math.exp(-(((c-n.mouthY)/.0018)**2))));let t=V(.0017,.0011,Math.abs(c-n.mouthY))*V(1,.8,Math.abs(u));m*=1-t*.94,g=Math.max(g,V(-1e-4,4e-4,c-n.mouthY)*V(.0014,.001,c-n.mouthY)*V(.78,.55,Math.abs(u)))}m*=1-.38*Math.exp(-(((i-+a)/.0017)**2+((c-n.mouthY)/.0014)**2)),m*=1-.1*Math.exp(-((e/(a*.7))**2+((c-(b-.0022))/.0018)**2)),m*=1-.07*Math.exp(-((e/.0016)**2))*V(y,y+.003,c)*V(n.noseBaseY,n.noseBaseY-.003,c)}if(c>n.noseBaseY-.008&&c<n.noseTipY+.01&&i<.026){let e=i-n.alaX*.52,t=c-(n.noseTipY-.0068),r=e*.94+t*.34,a=-e*.34+t*.94,o=1-.45*fg(r/.0026+.5),s=Math.hypot(r/.0027,a/(.00115*o));m*=1-.6*V(1.15,.3,s);let l=(n.noseTipY+n.noseBaseY)/2,u=(i-n.alaX*.88)/.0055,d=(c-l)/.005;m*=1-.2*Math.exp(-(((Math.hypot(u,d)-1.1)/.13)**2))*V(-.5,.4,u*.75+d*.66)}if(c>n.eyeY-.07&&c<n.eyeY+.04&&i<.075){m*=1-.07*Math.exp(-(((i-.0085)/.004)**2+((c-(n.eyeY-.012))/.016)**2)),m*=1-.12*Math.exp(-(((i-(n.eyeX-.016))/.0045)**2+((c-(n.eyeY+.002))/.006)**2)),m*=1-.065*Math.exp(-(((i-(n.eyeX+.008))/.016)**2+((c-(n.eyeY+.016))/.007)**2)),m*=1-l.at(i,c,.2);let e=Math.abs(c-n.eyeY)<.02?r0(i,c,n,r):null;e&&e.e<(r.up(e.a)+r.lo(e.a))/2&&(m*=1-.1*Math.exp(-(((e.dLo-7e-4)/.0011)**2))*V(.004,0,e.dCorner))}if(h<.5)for(let e of s)g=Math.max(g,e.at(i,c));if(c<n.mouthY+.04){let e=n.mouthY+.026-Math.max(0,v-.35)*.02+Math.max(0,v-.95)*.06,t=V(e+.003,e-.004,c)*V(1.5,1.32,v);if(p&&(t*=1-V(1.14,1,Math.abs(u))*V(b-.0013,b-4e-4,c)*V(y+.0013,y+4e-4,c)),(t*=Math.min(1,V(n.noseBaseY+.001,n.noseBaseY-.0025,c)+V(.42,.6,v)))>.01){let e=a4(d,o,7),n=e>.5?.55+.45*a4(d,o,3):.12+.1*e;_=fg(t)*n}}}i[p]=Math.round(fg(m)*255),i[p+1]=Math.round(fg(h)*255),i[p+2]=Math.round(fg(g)*255),i[p+3]=Math.round(fg(_)*255)}}return i}function c4(e,t,n=!1){let r=new Uint8Array(e*e*4),a=[0,0,0,255];for(let n=0;n<e;n++)for(let i=0;i<e;i++){a[3]=255,t(i/e,n/e,a);let o=(n*e+i)*4;r[o]=a[0],r[o+1]=a[1],r[o+2]=a[2],r[o+3]=a[3]}let o=new _s(r,e,e,O);return o.wrapS=o.wrapT=1e3,o.magFilter=1006,o.minFilter=D,o.generateMipmaps=!0,o.anisotropy=4,o.colorSpace=n?i:``,o.needsUpdate=!0,o}let l4=e=>Math.max(0,Math.min(255,Math.round(e*255))),u4=null;function d4(){return u4||=c4(256,(e,t,n)=>{let r=Math.sin((e*64+t*64)*Math.PI*2)*.5+.5,i=Math.sin(e*128*Math.PI*2)*.5+.5,a=I(e,t,16,3,41);n[0]=l4(.3+r*.22+i*.08+a*.3);let o=Math.sin(e*96*Math.PI*2)*Math.sin(t*96*Math.PI*2),s=I(e,t,32,2,43);n[1]=l4(.38+o*.1+s*.26+I(e*.2,t,8,2,44)*.1);let c=I(e,t,24,3,101),l=Math.abs(I(e,t,6,3,103)-.5)<.03?.75:1;n[2]=l4((.3+c*.4)*l+.05);let u=I(e,t,8,4,111),d=Math.sin((e*90+I(e,t,6,2,112)*10)*Math.PI*2)*.5+.5;n[3]=l4(.22+u*.45+d*.15)})}let f4=null;function p4(){if(f4)return f4;let e=g4(512);return f4=c4(512,(t,n,r)=>{let i=t*4%1,a=n<.1||n>.9?1:n<.14||n>.86?0:-1,o=0;if(a===1)o=1;else if(a===-1){let e=n-.5,t=Math.abs(i-.5)*1.3+Math.abs(e)*1.6<.42&&Math.abs(i-.5)*1.3+Math.abs(e)*1.6>.28,r=Math.hypot(i-.5,e*1.2)<.08,a=Math.hypot(+i,e)<.07||Math.hypot(i-1,e)<.07,s=Math.abs(e-Math.sin(i*Math.PI*2)*.18)<.035&&Math.abs(i-.5)>.3;o=t||r||a||s?1:0}r[0]=l4(o*(.85+I(t,n,64,2,7)*.15)),r[1]=e[Math.floor(n*512)*512+Math.floor(t*512)];let s=t*6,c=n*6,l=(s+Math.floor(c)%2*.5)%1,u=c%1,d=Math.abs(l-.5)<.06*(1-u)+.02&&u>.25&&u<.75,f=Math.hypot(l-.5,u-.28)<.07;r[2]=d||f?255:0})}let m4=/* @__PURE__ */ new Map;function h4(e){let t=m4.get(e);return t||m4.set(e,t=g4(e)),t}function g4(e){let t=new Uint8Array(e*e);if(typeof document>`u`)return t;let n=document.createElement(`canvas`);n.width=n.height=e;let r=n.getContext(`2d`,{willReadFrequently:!0});r.fillStyle=`#000`,r.fillRect(0,0,e,e),r.save(),r.scale(e/100,e/100),r.fillStyle=`#fff`,r.strokeStyle=`#fff`,r.lineJoin=`round`,r.lineCap=`round`,r.beginPath(),r.moveTo(38,30),r.bezierCurveTo(46,28,56,34,58,46),r.bezierCurveTo(60,56,58,64,54,70),r.bezierCurveTo(50,74,44,74,40,70),r.bezierCurveTo(36,62,34,50,34,42),r.closePath(),r.fill(),r.beginPath(),r.ellipse(34,26,9,8,-.3,0,Math.PI*2),r.fill(),r.beginPath(),r.moveTo(27,24),r.lineTo(18,21),r.lineTo(22,26),r.lineTo(17,30),r.lineTo(28,31),r.closePath(),r.fill();for(let e=0;e<5;e++){r.beginPath();let t=-.6+e*.45;r.moveTo(38+Math.cos(t)*6,27+Math.sin(t)*6),r.lineTo(44+Math.cos(t)*9,28+Math.sin(t)*10),r.lineTo(38+Math.cos(t+.3)*6,27+Math.sin(t+.3)*6),r.fill()}r.beginPath(),r.moveTo(29,18),r.lineTo(30,11),r.lineTo(33,15),r.lineTo(35,9),r.lineTo(37,15),r.lineTo(40,11),r.lineTo(40,19),r.closePath(),r.fill(),r.lineWidth=5,r.beginPath(),r.moveTo(40,40),r.quadraticCurveTo(30,40,24,36),r.stroke(),r.beginPath(),r.moveTo(42,50),r.quadraticCurveTo(30,52,26,46),r.stroke(),r.beginPath(),r.moveTo(48,68),r.quadraticCurveTo(40,78,36,90),r.stroke(),r.beginPath(),r.moveTo(54,66),r.quadraticCurveTo(62,78,58,90),r.stroke(),r.lineWidth=3;for(let[e,t]of[[24,36],[26,46],[36,90],[58,90]])for(let n=-1;n<=1;n++)r.beginPath(),r.moveTo(e,t),r.lineTo(e-5,t+n*3),r.stroke();r.beginPath(),r.moveTo(56,64),r.bezierCurveTo(74,60,64,40,76,30),r.stroke(),r.beginPath(),r.ellipse(78,27,5,7,.5,0,Math.PI*2),r.fill(),r.restore();let i=r.getImageData(0,0,e,e).data;for(let n=0;n<e;n++)for(let r=0;r<e;r++)t[(e-1-n)*e+r]=i[(n*e+r)*4];return t}let _4=null;function e3(){return _4||=c4(256,(e,t,n)=>{let r=I(e,0,12,3,201)*.7+I(e,t,4,2,202)*.3,i=I(e,.5,96,2,203)*.8+I(e,t,32,2,204)*.2,a=Math.sin((e*40+I(e,t,2,2,205)*2)*Math.PI*2)*.5+.5,o=.66+r*.22+i*.16+a*.06-.1;n[0]=n[1]=n[2]=l4(Math.min(1,o))},!0)}let t3=null;function n3(){if(t3)return t3;let e=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)};return t3=c4(256,(t,n,r)=>{let i=0;for(let r of[0,.5]){let a=t*46+r+Math.sin(n*6+Math.floor(t*46+r)*1.7)*.25,o=Math.floor(a),s=a-o-.5,c=.22+e(o+r*7)*.26,l=.62+e(o*3+11+r)*.38,u=1-Math.max(0,Math.min(1,(n-l*.55)/(l*.45))),d=Math.max(0,1-Math.abs(s)/(c*(.35+.65*u)));i=Math.max(i,d*+(n<l)*(.75+e(o+5)*.25))}let a=Math.min(1,t/.12,(1-t)/.12),o=Math.min(1,n/.3)**1.5;r[0]=r[1]=r[2]=l4(i*(.4+.6*a)*o)}),t3.wrapT=a,t3.needsUpdate=!0,t3}function r3(e,t,n,r){let i=e.pow(e.abs(r),e.vec3(4)),a=i.div(i.x.add(i.y).add(i.z).add(1e-5)),o=t;return e.texture(o,n.zy).mul(a.x).add(e.texture(o,n.xz).mul(a.y)).add(e.texture(o,n.xy).mul(a.z))}let i3=/* @__PURE__ */ new WeakMap;function a3(e){let t=i3.get(e);if(!t){let n=e.Fn(([t])=>e.fract(e.sin(e.dot(t,e.vec2(127.1,311.7))).mul(43758.5453))),r=e.Fn(([t])=>{let r=e.floor(t),i=e.fract(t),a=i.mul(i).mul(e.vec2(3).sub(i.mul(2)));return e.mix(e.mix(n(r),n(r.add(e.vec2(1,0))),a.x),e.mix(n(r.add(e.vec2(0,1))),n(r.add(e.vec2(1,1))),a.x),a.y)}),i=e.Fn(([t,r])=>{let i=e.floor(t),a=e.fract(t),o=a.mul(a).mul(e.vec2(3).sub(a.mul(2))),s=e.mod(i.x,r),c=e.mod(i.x.add(1),r);return e.mix(e.mix(n(e.vec2(s,i.y)),n(e.vec2(c,i.y)),o.x),e.mix(n(e.vec2(s,i.y.add(1))),n(e.vec2(c,i.y.add(1))),o.x),o.y)});i3.set(e,t={noise:e=>r(e),round:(t,n)=>i(t,e.float(n))})}return t}let o3=/* @__PURE__ */ new WeakMap;function s3(e,t){let n=o3.get(e.u);if(n)return n;let{noise:r,round:i}=a3(t),a=t.floor(t.attribute(`aKind`,`float`).add(.5)),o=t.attribute(`aCol2`,`vec3`),s=t.positionGeometry,c=t.normalGeometry.normalize(),l=t.uv(),u=(e,n)=>e.reduceRight((e,[n,r])=>t.select(a.equal(n),r,e),n),d=u([[1,t.float(9)],[3,t.float(5)],[4,t.float(7)],[5,t.float(5)]],t.float(6)),f=r3(t,e.u.tGarment.value,s.mul(d),c),p=(n=>t.texture(e.u.tPattern.value,n))(l),m=s.mul(82),h=t.abs(c),g=h.div(h.x.add(h.y).add(h.z)),_=e=>{let n=t.floor(e.y),r=t.vec2(e.x.add(t.mod(n,2).mul(.5)),e.y),i=t.fract(r).sub(.5),a=t.abs(t.length(i.mul(t.vec2(1,.8))).sub(.34)),o=t.fract(r.add(t.vec2(.5,.5))).sub(.5),s=t.abs(t.length(o.mul(t.vec2(1,.8))).sub(.34));return t.max(t.smoothstep(.13,.04,a),t.smoothstep(.13,.04,s).mul(.85))},v=_(t.vec2(m.z,m.y.mul(1.6))),y=_(t.vec2(m.x,m.y.mul(1.6))),b=v.mul(g.x.add(g.y.mul(.5))).add(y.mul(g.z.add(g.y.mul(.5)))),x=t.fwidth(m.y),S=t.float(1).sub(t.smoothstep(.05,.14,x)),C=t.sin(m.y.mul(6.2832)).mul(.035).mul(t.float(1).sub(t.smoothstep(.2,.5,x))).add(.6),w=t.select(a.equal(8),t.mix(C,b,S),t.float(0)),T=p.g,E=t.float(1).sub(t.smoothstep(5e-4,.0013,t.length(t.fwidth(s)))),D=u([[1,f.g],[2,f.r],[3,f.b],[4,f.a],[5,f.g],[6,f.g],[7,f.r],[8,t.float(.5)]],f.r),O=t.mix(.5,D,t.select(a.equal(4).or(a.equal(8)),t.float(1),E)),k=u([[1,t.float(.22)],[2,t.float(.18)],[3,t.float(.34)],[4,t.float(.75)],[5,t.float(.8)],[6,t.float(.3)],[7,t.mix(.18,.3,T)],[8,t.float(0)]],t.float(.24)),A=u([[1,t.float(.88)],[2,t.float(.78)],[3,t.float(.64)],[4,t.float(1)],[5,t.float(.85)],[6,t.mix(.8,.45,p.r)],[7,t.mix(.78,.55,T)],[8,t.mix(.62,.32,w)]],t.float(.92)),ee=u([[2,t.float(1)],[4,t.float(-1)],[7,t.float(1).sub(T)]],t.float(0)),te=t.fwidth(s.x).add(4e-4),ne=t.float(1).sub(t.smoothstep(te.negate(),te,s.x)),re=s.y.mul(14),ie=t.abs(t.fract(re).sub(.5)),ae=t.fwidth(re).add(.01),oe=t.float(1).sub(t.smoothstep(t.float(.25).sub(ae),t.float(.25).add(ae),ie)),se=u([[4,p.b],[6,p.r],[7,T],[9,ne],[10,oe]],t.float(0)),ce=t.select(a.equal(3).or(a.equal(4)).or(a.equal(5)).or(a.equal(8)),t.float(0),t.float(1)),le=t.atan2(s.x,s.z).div(6.2831853).add(.5),j=i(t.vec2(le.mul(20),s.y.mul(2.2)),20).mul(.7).add(i(t.vec2(le.mul(46),s.y.mul(5.06).add(5.1)),46).mul(.3)),ue=t.atan2(s.x,s.z),de=i(t.vec2(le.mul(12),s.y.mul(1.6).add(9.3)),12).mul(2.6),fe=t.pow(t.sin(ue.mul(9).add(de)).mul(.5).add(.5),.75),pe=t.smoothstep(1.2,.85,s.y).mul(.55).add(.25),me=t.mix(j,fe,pe),he=r(s.xy.mul(6).add(s.z.mul(4)).add(3.7)),ge=ce.mul(t.smoothstep(.75,.05,s.y)),_e=_p(t,O.mul(u([[4,t.float(.004)],[3,t.float(.0012)]],t.float(8e-4))).add(ce.mul(me).mul(.018)).add(w.mul(.0018)));return n={k:a,col2:o,det:O,str:k,rough:A,sheen:ee,tint:se,mail:w,cloth:ce,fold:me,dye:he,hem:ge,normal:_e,ndv:t.clamp(t.dot(_e,t.positionView.negate().normalize()),0,1)},o3.set(e.u,n),n}mp({id:`garment`,key:()=>`kynd-garment`,glsl(e,t){let n=t.u;Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute float aKind;
        attribute vec3 aCol2;
        varying float vKind;
        varying vec3 vCol2;
        varying vec3 vRestPos;
        varying vec3 vRestNrm;
        varying vec2 vUv0;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vKind = aKind;
        vCol2 = aCol2;
        vRestPos = position;
        vRestNrm = normal;
        vUv0 = uv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2D tGarment;
        uniform sampler2D tPattern;
        varying float vKind;
        varying vec3 vCol2;
        varying vec3 vRestPos;
        varying vec3 vRestNrm;
        varying vec2 vUv0;
        
  vec4 kyndTri(sampler2D t, vec3 p, vec3 n) {
    vec3 w = pow(abs(n), vec3(4.0));
    w /= (w.x + w.y + w.z + 1e-5);
    return texture2D(t, p.zy) * w.x + texture2D(t, p.xz) * w.y + texture2D(t, p.xy) * w.z;
  }
  float kyndHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float kyndNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(kyndHash(i), kyndHash(i + vec2(1.0, 0.0)), f.x), mix(kyndHash(i + vec2(0.0, 1.0)), kyndHash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  // The same, repeating every period cells across: for patterns that go right round a body and must
  // meet themselves at the back (they left a dotted seam down every spine).
  float kyndNoiseRound(vec2 p, float period) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float x0 = mod(i.x, period), x1 = mod(i.x + 1.0, period);
    return mix(mix(kyndHash(vec2(x0, i.y)), kyndHash(vec2(x1, i.y)), f.x), mix(kyndHash(vec2(x0, i.y + 1.0)), kyndHash(vec2(x1, i.y + 1.0)), f.x), f.y);
  }
  vec3 kyndBump(vec3 pos, vec3 n, float h) {
    vec3 sx = dFdx(pos);
    vec3 sy = dFdy(pos);
    vec3 r1 = cross(sy, n);
    vec3 r2 = cross(n, sx);
    float det = dot(sx, r1);
    vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
    return normalize(abs(det) * n - grad);
  }
`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float gK = floor(vKind + 0.5);
        vec3 gN = normalize(vRestNrm);
        float gScale = gK == 1.0 ? 9.0 : gK == 3.0 ? 5.0 : gK == 4.0 ? 7.0 : gK == 5.0 ? 5.0 : 6.0;
        vec4 gD = kyndTri(tGarment, vRestPos * gScale, gN);
        float gDet = gD.r;
        float gStr = 0.24;
        float gRough = 0.92;
        float gSheen = 0.0;
        if (gK == 1.0) { gDet = gD.g; gStr = 0.22; gRough = 0.88; }
        else if (gK == 2.0) { gDet = gD.r; gStr = 0.18; gRough = 0.78; gSheen = 1.0; }
        else if (gK == 3.0) { gDet = gD.b; gStr = 0.34; gRough = 0.64; }
        else if (gK == 4.0) {
          gDet = gD.a; gStr = 0.75; gRough = 1.0; gSheen = -1.0;
          float spot = texture2D(tPattern, vUv0).b;
          diffuseColor.rgb = mix(diffuseColor.rgb, vCol2, spot);
        }
        else if (gK == 5.0) { gDet = gD.g; gStr = 0.8; gRough = 0.85; }
        else if (gK == 6.0) {
          float e = texture2D(tPattern, vUv0).r;
          diffuseColor.rgb = mix(diffuseColor.rgb, vCol2, e);
          gDet = gD.g; gStr = 0.3; gRough = mix(0.8, 0.45, e);
        }
        else if (gK == 7.0) {
          float ch = texture2D(tPattern, vUv0).g;
          diffuseColor.rgb = mix(diffuseColor.rgb, vCol2, ch);
          gDet = gD.r; gStr = mix(0.18, 0.3, ch); gRough = mix(0.78, 0.55, ch); gSheen = 1.0 - ch;
        }
        // Parti-coloured cloth: split down the middle at the rest pose (a clean seam, never smeared).
        else if (gK == 9.0) {
          float w = fwidth(vRestPos.x) + 0.0004;
          diffuseColor.rgb = mix(diffuseColor.rgb, vCol2, 1.0 - smoothstep(-w, w, vRestPos.x));
        }
        // Rayed cloth: even bands round the body, about 7 cm from one to the next.
        else if (gK == 10.0) {
          float sy = vRestPos.y * 14.0;
          float f = abs(fract(sy) - 0.5);
          float w = fwidth(sy) + 0.01;
          diffuseColor.rgb = mix(diffuseColor.rgb, vCol2, 1.0 - smoothstep(0.25 - w, 0.25 + w, f));
        }
        // Mail: rows of interlocking rings, each row half a ring over from the last, seen on the
        // two planes the surface faces most. Up close the rings and the dark gaps between them;
        // further off (where a ring is smaller than a pixel) it settles to a steel grey with no shimmer.
        float gMail = 0.0;
        if (gK == 8.0) {
          vec3 mp = vRestPos * 82.0;
          vec3 mw = abs(gN); mw /= (mw.x + mw.y + mw.z);
          float rx = 0.0, rz = 0.0;
          for (int pl = 0; pl < 2; pl++) {
            vec2 q = pl == 0 ? vec2(mp.z, mp.y * 1.6) : vec2(mp.x, mp.y * 1.6);
            float row = floor(q.y);
            q.x += mod(row, 2.0) * 0.5;
            vec2 f = fract(q) - 0.5;
            float d1 = abs(length(f * vec2(1.0, 0.8)) - 0.34);
            // The neighbouring row's rings pass through this one (the interlock).
            vec2 f2 = fract(q + vec2(0.5, 0.5)) - 0.5;
            float d2 = abs(length(f2 * vec2(1.0, 0.8)) - 0.34);
            float ring = max(smoothstep(0.13, 0.04, d1), smoothstep(0.13, 0.04, d2) * 0.85);
            if (pl == 0) rx = ring; else rz = ring;
          }
          float ring = rx * (mw.x + mw.y * 0.5) + rz * (mw.z + mw.y * 0.5);
          float fade = 1.0 - smoothstep(0.05, 0.14, fwidth(mp.y));
          // Far off: steel grey with a faint grain (the rows still read as a texture, not noise).
          float far = 0.6 + 0.035 * sin(mp.y * 6.2832) * (1.0 - smoothstep(0.2, 0.5, fwidth(mp.y)));
          gMail = mix(far, ring, fade);
          diffuseColor.rgb *= mix(0.45, 1.15, gMail);
          gDet = 0.5; gStr = 0.0; gRough = mix(0.62, 0.32, gMail);
        }
        // (Where a thread nears a pixel's width the weave evens out, or its ribs beat with the pixels in
        // contour rings.)
        float gFine = 1.0 - smoothstep(0.0005, 0.0013, length(fwidth(vRestPos)));
        gDet = mix(0.5, gDet, gK == 4.0 || gK == 8.0 ? 1.0 : gFine);
        diffuseColor.rgb *= mix(1.0, gDet * 2.0, gStr);
        // Woven cloth (not leather, fur or straw) hangs: soft drape folds running down it, a
        // little uneven dye, and the hem grubbier than the shoulders from brushing the floor.
        float gCloth = (gK == 3.0 || gK == 4.0 || gK == 5.0 || gK == 8.0) ? 0.0 : 1.0;
        // (Round the body, a few folds a side, long down it; two octaves.)
        float gTurn = atan(vRestPos.x, vRestPos.z) / 6.2831853 + 0.5;
        float gSoft = kyndNoiseRound(vec2(gTurn * 20.0, vRestPos.y * 2.2), 20.0) * 0.7 + kyndNoiseRound(vec2(gTurn * 46.0, vRestPos.y * 5.06 + 5.1), 46.0) * 0.3;
        // Drape (2.0, S6): long folds hanging down the cloth, about every 11 cm round the body,
        // wandering as they fall, crisper in the valleys than on the ridges; strongest below the
        // belt, where cloth hangs free, and soft over the shoulders.
        float gAng = atan(vRestPos.x, vRestPos.z);
        float gWander = kyndNoiseRound(vec2(gTurn * 12.0, vRestPos.y * 1.6 + 9.3), 12.0) * 2.6;
        float gDrape = pow(0.5 + 0.5 * sin(gAng * 9.0 + gWander), 0.75);
        float gDrapeW = 0.25 + 0.55 * smoothstep(1.2, 0.85, vRestPos.y);
        float gFold = mix(gSoft, gDrape, gDrapeW);
        float gDye = kyndNoise(vRestPos.xy * 6.0 + vRestPos.z * 4.0 + 3.7);
        diffuseColor.rgb *= 1.0 + gCloth * ((gFold - 0.5) * 0.3 + (gDye - 0.5) * 0.08);
        float gHem = gCloth * smoothstep(0.75, 0.05, vRestPos.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.8, 0.74, 0.66), gHem * 0.32);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = clamp(gRough + (0.5 - gDet) * 0.25, 0.08, 1.0);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
        if (gK == 8.0) metalnessFactor = 0.75;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        normal = kyndBump(-vViewPosition, normal, gDet * (gK == 4.0 ? 0.004 : gK == 3.0 ? 0.0012 : 0.0008) + gCloth * gFold * 0.018 + gMail * 0.0018);
        float gNdv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
        if (gSheen > 0.5) diffuseColor.rgb *= mix(1.45, 0.72, pow(gNdv, 0.7));
        else if (gSheen < -0.5) diffuseColor.rgb *= mix(1.3, 0.92, gNdv);
        else diffuseColor.rgb *= mix(1.12, 1.0, gNdv);`)},tslDiffuse(e,t){let n=s3(e,t);return e=>{let r=t.mix(e.rgb,n.col2,n.tint);r=r.mul(t.select(n.k.equal(8),t.mix(.45,1.15,n.mail),t.float(1))),r=r.mul(t.mix(t.float(1),n.det.mul(2),n.str)),r=r.mul(n.cloth.mul(n.fold.sub(.5).mul(.3).add(n.dye.sub(.5).mul(.08))).add(1)),r=t.mix(r,r.mul(t.vec3(.8,.74,.66)),n.hem.mul(.32));let i=t.select(n.sheen.greaterThan(.5),t.mix(1.45,.72,t.pow(n.ndv,.7)),t.select(n.sheen.lessThan(-.5),t.mix(1.3,.92,n.ndv),t.mix(1.12,1,n.ndv)));return t.vec4(r.mul(i),e.a)}},tsl(e,t,n){let r=s3(t,n);e.roughnessNode=n.clamp(r.rough.add(n.float(.5).sub(r.det).mul(.25)),.08,1),e.metalnessNode=n.select(r.k.equal(8),n.float(.75),n.materialMetalness),e.normalNode=r.normal}});function c3(e){gp(e,`garment`,{u:{tGarment:{value:d4()},tPattern:{value:p4()}}})}let l3=/* @__PURE__ */ new WeakMap;function u3(e,t){let n=l3.get(e);if(n)return n;let r=e=>t.uniform(e.value).onRenderUpdate(()=>e.value),i=r(e.uAge),a=r(e.uStubble),o=r(e.uFreckles),s=r(e.uScar),c=t.uv(),l=t.texture(a6(),c),u=t.attribute(`color`,`vec3`),d=t.attribute(`aCol2`,`vec3`),f=e=>t.fract(t.sin(t.dot(e,t.vec2(127.1,311.7))).mul(43758.5453)),p=t.mix(u,d,l.g);p=p.mul(t.mix(t.vec3(.12,.045,.04),t.vec3(1),l.r));let m=t.step(.5,l.g);p=p.mul(t.mix(t.vec3(1),t.vec3(.66,.5,.46),l.b.mul(i).mul(t.float(1).sub(m)))),p=t.mix(p,p.mul(t.vec3(.42,.3,.3)),l.b.mul(m).mul(.7)),p=p.mul(t.mix(t.vec3(1),t.vec3(.38,.35,.33),l.a.mul(a)));let h=c.mul(240),g=t.floor(h),_=f(g),v=t.vec2(f(g.add(7.1)),f(g.add(3.3))).sub(.5),y=t.smoothstep(.36,.12,t.length(t.fract(h).sub(.5).sub(v.mul(.45)))).mul(t.step(.55,_)),b=c.sub(t.vec2(.5,.41)).div(t.vec2(.24,.085)),x=t.exp(t.dot(b,b).negate()).mul(t.float(1).sub(l.g));p=t.select(o.greaterThan(.5),p.mul(t.mix(t.vec3(1),t.vec3(.74,.54,.42),y.mul(x).mul(_.mul(.4).add(.6)))),p);let S=t.vec2(t.abs(c.x.sub(.5)),c.y).mul(t.vec2(1,1.04)),C=t.vec2(.135,.43),w=t.vec2(.2,.31),T=S.sub(C),E=w.sub(C),D=t.length(T.sub(E.mul(t.clamp(t.dot(T,E).div(t.dot(E,E)),0,1)))),O=t.smoothstep(.0035,.001,D).mul(t.step(.5,c.x));p=t.select(s.greaterThan(.5),t.mix(p,p.mul(t.vec3(1.12,.86,.84)),O),p);let k=t.clamp(t.dot(t.normalView.mul(t.faceDirection),t.positionView.negate().normalize()),0,1),A=f(t.floor(c.mul(900)));return n={fT:l,skin:p,ndv:k,pore:A},l3.set(e,n),n}let d3=[1,.7,.58];function f3(){let e=P.lights_physical_pars_fragment,t=`reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );`;return e.includes(t)?e.replace(t,`float kWrap = saturate( ( dot( geometryNormal, directLight.direction ) + ${.5.toFixed(2)} ) / ${1.5.toFixed(2)} );
	vec3 kScatter = directLight.color * max( kWrap - dotNL, 0.0 ) * vec3( ${d3.map(e=>e.toFixed(2)).join(`, `)} );
	reflectedLight.directDiffuse += ( irradiance + kScatter ) * BRDF_Lambert( material.diffuseColor );`):e}function p3(e,t){gp(e,`skin`,t)}function m3(e){let t=e.uv(),n=t=>e.fract(e.sin(t).mul(43758.5453)),r=t=>{let r=e.floor(t),i=e.fract(t);return e.mix(n(r),n(r.add(1)),i.mul(i).mul(e.float(3).sub(i.mul(2))))},i=e.attribute(`color`,`vec3`),a=e.step(5,t.x),o=t.x.greaterThan(15),s=e.vec2(t.x.sub(e.select(o,e.float(20),e.float(10))),t.y),c=e.length(s),l=e.atan2(s.y,s.x),u=e.clamp(c.sub(.18).div(.38000000000000006),0,1),d=r(l.mul(22)).mul(.6).add(r(l.mul(57).add(u.mul(3))).mul(.4)),f=i.mul(d.mul(.42).add(.78));f=e.mix(f,i.mul(1.45).add(.025),e.smoothstep(.32,0,u).mul(.55)),f=f.mul(e.float(1).sub(e.smoothstep(.55,.8,u).mul(r(l.mul(9))).mul(.25))),f=f.mul(e.mix(1,.32,e.smoothstep(.7,1,u)));let p=e.select(o,e.vec3(.78,.72,.6),e.vec3(.86,.82,.76));p=e.mix(p,e.vec3(.8,.6,.56),e.smoothstep(.62,.98,e.abs(s.x)).mul(.45)),p=p.mul(e.mix(.62,1,e.smoothstep(.62,.05,s.y)));let m=e.smoothstep(.5800000000000001,.548,c),h=e.mix(p,f,m);h=e.mix(h,e.vec3(.012,.01,.01),e.smoothstep(.19799999999999998,.16799999999999998,c));let g=e.positionView.negate().normalize(),_=e.vec3(-.45,.6,1).normalize().add(g).normalize(),v=e.smoothstep(.9965,.9988,e.dot(e.normalView.mul(e.faceDirection),_)).mul(e.step(c,.62));return{ball:a,eye:h,spec:v,glow:e.select(i.r.greaterThan(1.5),e.vec3(.9),e.vec3(0))}}mp({id:`skin`,key:()=>`kynd-skin4`,glsl(e,t){Object.assign(e.uniforms,t,{tFace:{value:a6()}}),e.fragmentShader=e.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,f3()),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec3 aCol2;
        varying vec3 vLip;
        varying vec2 vFaceUv;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vLip = aCol2;
        vFaceUv = uv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2D tFace;
        uniform float uAge;
        uniform float uStubble;
        uniform float uFreckles;
        uniform float uScar;
        varying vec3 vLip;
        varying vec2 vFaceUv;
        float kHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float kSeg(vec2 p, vec2 a, vec2 b) {
          vec2 pa = p - a, ba = b - a;
          float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
          return length(pa - ba * h);
        }`).replace(`#include <map_fragment>`,`
        vec4 fT = texture2D(tFace, vFaceUv);`).replace(`#include <color_fragment>`,`
        vec3 skinC = mix(vColor, vLip, fT.g);
        skinC *= mix(vec3(0.12, 0.045, 0.04), vec3(1.0), fT.r);
        float inLips = step(0.5, fT.g);
        skinC *= mix(vec3(1.0), vec3(0.66, 0.5, 0.46), fT.b * uAge * (1.0 - inLips));
        // Closed lips meet in a dark crease (the teeth are real geometry, seen when the mouth opens).
        skinC = mix(skinC, skinC * vec3(0.42, 0.3, 0.3), fT.b * inLips * 0.7);
        skinC *= mix(vec3(1.0), vec3(0.38, 0.35, 0.33), fT.a * uStubble);
        if (uFreckles > 0.5) {
          vec2 q = vFaceUv * 240.0;
          vec2 id = floor(q);
          float h = kHash(id);
          vec2 off = vec2(kHash(id + 7.1), kHash(id + 3.3)) - 0.5;
          float dotm = smoothstep(0.36, 0.12, length(fract(q) - 0.5 - off * 0.45)) * step(0.55, h);
          vec2 du = (vFaceUv - vec2(0.5, 0.41)) / vec2(0.24, 0.085);
          float region = exp(-dot(du, du)) * (1.0 - fT.g);
          skinC *= mix(vec3(1.0), vec3(0.74, 0.54, 0.42), dotm * region * (0.6 + 0.4 * h));
        }
        if (uScar > 0.5) {
          vec2 sp = vec2(abs(vFaceUv.x - 0.5), vFaceUv.y);
          float d = kSeg(sp * vec2(1.0, 1.04), vec2(0.135, 0.43), vec2(0.2, 0.31));
          float scar = smoothstep(0.0035, 0.001, d) * step(0.5, vFaceUv.x);
          skinC = mix(skinC, skinC * vec3(1.12, 0.86, 0.84), scar);
        }
        diffuseColor.rgb *= skinC;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.42, fT.g * 0.85) + (1.0 - fT.r) * 0.5;
        float pore = kHash(floor(vFaceUv * 900.0));
        roughnessFactor += (pore - 0.5) * 0.08;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        // A little light scattered through the skin: warm, soft shadows instead of grey ones.
        totalEmissiveRadiance += diffuseColor.rgb * vec3(0.10, 0.045, 0.03);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        float sNdv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
        diffuseColor.rgb *= mix(vec3(1.08, 0.94, 0.9), vec3(1.0), sNdv);`)},tslDiffuse(e,t){let n=u3(e,t);return e=>t.vec4(t.materialColor.rgb.mul(n.skin).mul(t.mix(t.vec3(1.08,.94,.9),t.vec3(1),n.ndv)),e.a)},tsl(e,t,n){let r=u3(t,n);e.roughnessNode=n.mix(n.materialRoughness,.42,r.fT.g.mul(.85)).add(n.float(1).sub(r.fT.r).mul(.5)).add(r.pore.sub(.5).mul(.08)),e.emissiveNode=n.diffuseColor.rgb.mul(n.vec3(.1,.045,.03));let i=e,a=i.setupLightingModel.bind(e);i.setupLightingModel=(...e)=>{let t=a(...e),r=t.direct.bind(t);return t.direct=(e,...t)=>{r(e,...t);let i=n.transformedNormalView.dot(e.lightDirection),a=i.add(.5).div(1.5).clamp(),o=e.lightColor.mul(n.max(a.sub(i.clamp()),0)).mul(n.vec3(...d3));e.reflectedLight.directDiffuse.addAssign(o.mul(n.diffuseColor.rgb).mul(1/Math.PI))},t}}}),mp({id:`eye`,key:()=>`kynd-eye2`,glsl(e){e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        varying vec2 vEyeUv;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vEyeUv = uv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vEyeUv;
        float eHash(float n) { return fract(sin(n) * 43758.5453); }
        float eNoise(float x) { float i = floor(x); float f = fract(x); return mix(eHash(i), eHash(i + 1.0), f * f * (3.0 - 2.0 * f)); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float eyeBall = step(5.0, vEyeUv.x);
        vec2 ep = vec2(vEyeUv.x - (vEyeUv.x > 15.0 ? 20.0 : 10.0), vEyeUv.y);
        float er = length(ep);
        if (eyeBall > 0.5) {
          float irisR = 0.56;
          float pupilR = 0.18;
          float ang = atan(ep.y, ep.x);
          vec3 irisC = vColor;
          // Radial fibres, a lighter collarette round the pupil, darker crypts, a limbal ring.
          float t = clamp((er - pupilR) / (irisR - pupilR), 0.0, 1.0);
          float fib = eNoise(ang * 22.0) * 0.6 + eNoise(ang * 57.0 + t * 3.0) * 0.4;
          vec3 iris = irisC * (0.78 + fib * 0.42);
          iris = mix(iris, irisC * 1.45 + vec3(0.025), smoothstep(0.32, 0.0, t) * 0.55);
          iris *= 1.0 - 0.25 * smoothstep(0.55, 0.8, t) * eNoise(ang * 9.0);
          iris *= mix(1.0, 0.32, smoothstep(0.7, 1.0, t));
          vec3 white = vEyeUv.x > 15.0 ? vec3(0.78, 0.72, 0.6) : vec3(0.86, 0.82, 0.76);
          // Whites: rosier toward the corners, shaded under the upper lid.
          white = mix(white, vec3(0.8, 0.6, 0.56), smoothstep(0.62, 0.98, abs(ep.x)) * 0.45);
          white *= mix(0.62, 1.0, smoothstep(0.62, 0.05, ep.y));
          float inIris = smoothstep(irisR + 0.02, irisR - 0.012, er);
          vec3 eyeC = mix(white, iris, inIris);
          eyeC = mix(eyeC, vec3(0.012, 0.01, 0.01), smoothstep(pupilR + 0.018, pupilR - 0.012, er));
          diffuseColor.rgb = eyeC;
        }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        if (vColor.r > 1.5) totalEmissiveRadiance += vec3(0.9);
        if (eyeBall > 0.5) {
          // Catch-light: the reflection of a soft light above and beside the viewer, on the cornea.
          vec3 vdir = normalize(vViewPosition);
          vec3 hl = normalize(normalize(vec3(-0.45, 0.6, 1.0)) + vdir);
          float spec = smoothstep(0.9965, 0.9988, dot(normal, hl)) * step(er, 0.62);
          totalEmissiveRadiance += vec3(1.1) * spec;
        }`)},tslDiffuse(e,t){let n=m3(t);return e=>t.vec4(t.select(n.ball.greaterThan(.5),n.eye,e.rgb),e.a)},tsl(e,t,n){let r=m3(n);e.emissiveNode=r.glow.add(n.select(r.ball.greaterThan(.5),n.vec3(1.1).mul(r.spec),n.vec3(0)))}});function h3(e){gp(e,`eye`,null)}function g3(e,t){return e.bump?t.bumpMap(t.texture(e.bump),t.float(e.scale)):t.normalView.mul(t.faceDirection)}let _3=[-.35,.75,.55];mp({id:`hair`,key:()=>`kynd-hair`,glsl(e){e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      float hNdv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
      diffuseColor.rgb *= mix(1.22, 0.96, hNdv);
      #ifdef USE_MAP
      {
        vec3 hdx = dFdx(-vViewPosition), hdy = dFdy(-vViewPosition);
        vec2 hux = dFdx(vMapUv), huy = dFdy(vMapUv);
        vec3 hT = hdy * hux.x - hdx * huy.x;
        hT = normalize(hT - normal * dot(hT, normal) + vec3(1e-6));
        float hs = texture2D(map, vMapUv).r - 0.55;
        vec3 hH = normalize(normalize(vec3(${_3.join(`, `)})) + normalize(vViewPosition));
        vec3 hT1 = normalize(hT + normal * (0.1 + hs * 0.6));
        vec3 hT2 = normalize(hT - normal * (0.12 - hs * 0.5));
        float d1 = dot(hT1, hH), d2 = dot(hT2, hH);
        float k1 = pow(clamp(1.0 - d1 * d1, 0.0, 1.0), 70.0);
        float k2 = pow(clamp(1.0 - d2 * d2, 0.0, 1.0), 14.0);
        float hFace = clamp(dot(normal, normalize(vec3(${_3.join(`, `)}))) * 0.6 + 0.4, 0.0, 1.0);
        // (The pale band takes most of its strength from the hair's own lightness: a fixed white one
        // made every dark head look wet.)
        diffuseColor.rgb += ((vec3(0.022) + diffuseColor.rgb * 0.7) * k1 * clamp(0.55 + hs * 2.0, 0.0, 1.0) + diffuseColor.rgb * 0.55 * k2 * clamp(0.6 + hs * 1.5, 0.0, 1.0)) * hFace;
      }
      #endif`)},tslDiffuse(e,t){let n=g3(e,t),r=t.clamp(t.dot(n,t.positionView.negate().normalize()),0,1);if(!e.bump)return e=>t.vec4(e.rgb.mul(t.mix(1.22,.96,r)),e.a);let i=t.uv(),a=t.dFdx(t.positionView),o=t.dFdy(t.positionView),s=t.dFdx(i),c=t.dFdy(i),l=o.mul(s.x).sub(a.mul(c.x)),u=l.sub(n.mul(t.dot(l,n))).add(t.vec3(1e-6)).normalize(),d=t.texture(e.bump,i).r.sub(.55),f=t.vec3(_3[0],_3[1],_3[2]).normalize(),p=f.add(t.positionView.negate().normalize()).normalize(),m=u.add(n.mul(d.mul(.6).add(.1))).normalize(),h=u.sub(n.mul(t.float(.12).sub(d.mul(.5)))).normalize(),g=t.dot(m,p),_=t.dot(h,p),v=t.pow(t.clamp(t.float(1).sub(g.mul(g)),0,1),70),y=t.pow(t.clamp(t.float(1).sub(_.mul(_)),0,1),14),b=t.clamp(t.dot(n,f).mul(.6).add(.4),0,1);return e=>{let n=e.rgb.mul(t.mix(1.22,.96,r)),i=t.vec3(.022).add(n.mul(.7)).mul(v).mul(t.clamp(d.mul(2).add(.55),0,1)).add(n.mul(.55).mul(y).mul(t.clamp(d.mul(1.5).add(.6),0,1))).mul(b);return t.vec4(n.add(i),e.a)}},tsl(e,t,n){e.normalNode=g3(t,n)}});function e6(e){gp(e,`hair`,{bump:e.bumpMap,scale:e.bumpScale})}let t6=null;function n6(){if(t6)return t6;let e=new cf({vertexColors:!0,roughness:.9,side:2});c3(e);let t=new cf({vertexColors:!0,roughness:.9,map:e3(),bumpMap:e3(),bumpScale:.0012});e6(t);let n=new cf({vertexColors:!0,roughness:.12});h3(n);let r=new cf({vertexColors:!0,roughness:.3,metalness:.85}),i=new cf({vertexColors:!0,roughness:.9,map:e3(),alphaMap:n3(),alphaTest:.42,side:2});return e6(i),t6={garment:e,hair:t,eye:n,metal:r,strands:i}}function r6(){let e=new fy({sex:`female`,jaw:.5,nose:.5,faceWidth:.5,faceLength:.5,cheekbones:.5,eyeSpacing:.5,eyeSize:.5,eyeShape:.5,mouthWidth:.5,lipFullness:.5,browShape:.5,...Object.fromEntries(lh.map(e=>[e,.5]))},`adult`),t=/* @__PURE__ */ new Float32Array(19019),n=new j;for(let r=0;r<=142;r++){let i=-.032+.28400000000000003*r/142,a=e.phiAt(0,i);for(let o=0;o<=132;o++){let s=1.32*o/132,c=V(1.35,.85,s);e.point(s,c>0?a+(e.phiAt(s,i)-a)*c:a,n),t[r*133+o]=n.x}}return(e,n)=>{let r=Math.min(131.999999,Math.abs(e)/1.32*132),i=Math.max(0,Math.min(141.999999,(n- -.032)/.28400000000000003*142)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=t[o*133+a]*(1-s)+t[o*133+a+1]*s,u=t[(o+1)*133+a]*(1-s)+t[(o+1)*133+a+1]*s;return Math.sign(e)*(l*(1-c)+u*c)}}let i6=null;function a6(){return i6||(i6=new _s(s4(1024,r6()),1024,1024,O),i6.wrapS=i6.wrapT=a,i6.magFilter=1006,i6.minFilter=D,i6.generateMipmaps=!0,i6.anisotropy=8,i6.colorSpace=``,i6.needsUpdate=!0,i6)}let o6=/* @__PURE__ */ new Map;function s6(e){let t=`${e.age.toFixed(2)}|${e.stubble.toFixed(2)}|${e.freckles}|${e.scar}`,n=o6.get(t);return n||(n=new cf({vertexColors:!0,roughness:.58}),p3(n,{uAge:{value:e.age},uStubble:{value:e.stubble},uFreckles:{value:+!!e.freckles},uScar:{value:+!!e.scar}}),o6.set(t,n)),n}let c6=[],l6=[],u6=[],d6=[],f6=(e,t,n,r)=>Math.exp(-((e/n)**2)-(t/r)**2),p6=(e,t)=>Math.exp(-((e/t)**2)),m6=e=>[.086*e,1.322];function h6(e,t,n){let{w:r,female:i,mature:a}=n,o=Math.abs(e.x),s=e.y,c=V(.15,.6,t),l=V(.15,.6,-t),u=i?0:a,d=0,f=1.478+.03*V(.02,.15*r,o),p=V(.012,.03,o)*V(.17*r,.12*r,o);if(d+=c*p*(.0042*p6(s-f,.009)-.003*p6(s-f-.022,.012))*(.5+.5*a),d-=c*.006*f6(o,s-1.505,.018,.016),d-=c*.0035*p6(o,.012)*V(1.2,1.26,s)*V(1.47,1.42,s)*(.4+.6*u),u>0){let e=o-.078*r,t=s-1.335,n=Math.exp(-((e/(.075*r))**2))*Math.exp(t>0?-((t/.07)**2):-((t/.042)**4));d+=c*u*.011*n;let i=1.29+.25*Math.max(0,o-.09*r);d-=c*u*.0016*p6(s-i,.013)*V(.02,.05,o)*V(.17*r,.12*r,o);let[a,l]=m6(r);d+=c*u*.0018*f6(o-a,s-l,.006,.006)}if(i&&a>0){let e=1.215+.12*Math.max(0,o-.06*r);d-=c*a*.003*p6(s-e,.012)*V(.015,.04,o)*V(.15*r,.11*r,o)}let m=1.215-.85*Math.max(0,o-.015)**1.4;if(d-=c*.0024*p6(s-m,.014)*V(.01,.03,o)*V(.15*r,.11*r,o)*(.4+.6*a),d+=c*.004*f6(o,s-1.06,.07*r,.09)*a,d-=c*.0022*p6(o,.012)*V(1.06,1.1,s)*V(1.21,1.17,s)*(.3+.7*u),u>0){let e=V(.012,.02,o)*V(.07*r,.05*r,o);d-=c*u*e*.0012*(p6(s-1.165,.011)+p6(s-1.115,.011))}let h=f6(o,s-(i?1.025:1.035),.0075,.009);d+=c*(-.0075*h+.0012*f6(o,s-(i?1.025:1.035),.016,.018));let g=Math.abs(s-(.885+.9*(o-.035)));d-=c*.0024*p6(g,.009)*V(.03,.05,o)*V(.13*r,.1*r,o)*V(.83,.88,s)*(.3+.7*a);let _=o-.072*r,v=s-1.36,y=Math.exp(-((_/(.055*r))**2)-(v/.075)**2);d+=l*.0065*y*(.5+.5*a),d-=l*.0018*p6(o-.03*r,.008)*V(1.28,1.32,s)*V(1.44,1.4,s);let b=V(.88,.95,s)*V(1.46,1.38,s);return d+=l*b*.004*p6(o-.03*r,.02),d-=l*b*.005*p6(o,.009),d-=l*.003*f6(o-.035*r,s-.905,.011,.012),i&&(d-=l*a*.004*f6(o,s-.98,.1*r,.06)),d}function g6(e,t,n){let{w:r,female:i,mature:a}=n,o=Math.abs(e.x),s=e.y,c=V(.15,.6,t),l=h6(e,t,n),u=1+Math.min(0,l+.0018)*4;u-=c*.35*f6(o,s-(i?1.025:1.035),.005,.006);let d=0;if(!i&&a>0){let[e,t]=m6(r);d=c*a*V(.0105,.0072,Math.hypot(o-e,(s-t)*1.05))}return{k:Math.max(.72,u),nipple:d}}function _6(e,t,n){return V(.55,.9,Math.abs(t))*V(n*.55,n*.85,Math.abs(e.x))*V(1.28,1.38,e.y)*V(1.52,1.47,e.y)}var eb=class{rx;zf;zb;e;top;bottom;keyHeights;folds;train;flatFront=!1;constructor(e,t=null,n=0){this.folds=t,this.train=n,this.rx=new pg(e.map(e=>[e.y,e.rx])),this.zf=new pg(e.map(e=>[e.y,e.zf])),this.zb=new pg(e.map(e=>[e.y,e.zb])),this.e=new pg(e.map(e=>[e.y,e.e??2.1])),this.top=Math.max(...e.map(e=>e.y)),this.bottom=Math.min(...e.map(e=>e.y)),this.keyHeights=e.map(e=>e.y)}foldAt(e,t){if(!this.folds)return 0;let n=this.folds.amp.at(t);if(n<=0)return 0;this.flatFront&&(n*=V(.1,.4,Math.abs(Math.atan2(Math.sin(e),Math.cos(e)))));let r=e*this.folds.n+this.folds.phase+t*1.3+Math.sin(e*3+this.folds.phase)*.22,i=(Math.sin(r)*.5+.5)**.6*2-1;return n*1.25*(i*.82+Math.sin(r*2+t*2.4)*.14+Math.sin(r*3-t*1.7)*.04)}hemDip(e,t){if(!this.folds||t>this.bottom+.1)return 0;let n=this.foldAt(e,this.bottom);return Math.max(0,-n)*.35*V(this.bottom+.1,this.bottom,t)}at(e,t,n,r){let i=Math.cos(e),a=H(this.zb.at(t),this.zf.at(t),V(-.35,.35,i)),o=this.rx.at(t),[s,c]=mg(e,o,a,this.e.at(t)),l=1+this.foldAt(e,t),u=s/(o*o),d=c/(a*a),f=Math.hypot(u,d)||1;u/=f,d/=f;let p=c*l+d*n,m=Math.min(t,Math.max(t-this.hemDip(e,t),.004));if(this.train>0&&i<0){let e=(-i)**2*V(.45,.02,t);p-=this.train*e,m-=.015*e}return r.set(s*l+u*n,m,p)}};function tb(e,t,n=0){let r=e.w,i=t+n;if(e.female){let t=e.mature;return[{y:.82,rx:(.17+.02*t)*r+i,zf:.125*r+i,zb:(.13+.02*t)*r+i},{y:.94,rx:(.16+.016*t)*r+i,zf:.118*r+i,zb:(.125+.018*t)*r+i},{y:1.06,rx:(.142-.012*t)*r+i,zf:.1*r+i,zb:.098*r+i},{y:1.16,rx:.144*r+i,zf:(.108+.004*t)*r+i,zb:.1*r+i},{y:1.27,rx:(.15+.008*t)*r+i,zf:(.11+.032*t)*r+i,zb:.102*r+i,e:2.2},{y:1.36,rx:.168*r+i,zf:(.108+.016*t)*r+i,zb:.1*r+i,e:2.3},{y:1.43,rx:.19*r+i,zf:.094*r+i,zb:.094*r+i,e:2.7},{y:1.47,rx:.175*r+i,zf:.086*r+i,zb:.088*r+i,e:2.7},{y:1.5,rx:.128+i,zf:.074+i,zb:.076+i,e:2.3},{y:1.525,rx:.088+i,zf:.062+i,zb:.066+i},{y:1.548,rx:.058+i*.5,zf:.054+i*.5,zb:.058+i*.5}]}return[{y:.82,rx:.172*r+i,zf:.128*r+i,zb:.132*r+i},{y:.94,rx:.166*r+i,zf:.12*r+i,zb:.126*r+i},{y:1.05,rx:.158*r+i,zf:.118*r+i+n,zb:.114*r+i},{y:1.18,rx:.166*r+i,zf:.128*r+i,zb:.116*r+i},{y:1.3,rx:.176*r+i,zf:.134*r+i,zb:.118*r+i,e:2.3},{y:1.38,rx:.19*r+i,zf:.126*r+i,zb:.116*r+i,e:2.5},{y:1.44,rx:.205*r+i,zf:.11*r+i,zb:.106*r+i,e:2.9},{y:1.48,rx:.188*r+i,zf:.097*r+i,zb:.097*r+i,e:2.9},{y:1.51,rx:.14+i,zf:.082+i,zb:.084+i,e:2.4},{y:1.535,rx:.096+i,zf:.07+i,zb:.074+i},{y:1.56,rx:.064+i*.5,zf:.06+i*.5,zb:.064+i*.5}]}let nb=new j;function rb(e,t,n,r=[]){return dg(z(t,e,Math.max(2,Math.round((e-t)/n))),r.filter(n=>n>t&&n<e))}function ib(e,t=[]){return dg(B(e,-Math.PI),t)}function ab(e,t){let n=e[t].y;return t+1<e.length&&e[t+1].y===n&&!e[t+1].inner==!e[t].inner?n+1e-4:t>0&&e[t-1].y===n&&!e[t-1].inner==!e[t].inner?n-1e-4:n}function ob(e,t,n){let r=Math.min(t,n-.002);return e<=1.36?e:e<=1.5?H(1.36,r,(e-1.36)/.1399999999999999):H(r,n,(e-1.5)/(n-1.5))}function sb(e,t){let n=Math.abs(e),r=Math.max(t,.012);return n>=1?e:Math.sign(e)*(n<=.3?n/.3*r:H(r,1,(n-.3)/.7))}function Q(e,t,n,r,i){let a=i.hemDepth??.05,o=i.bands??[],s=e=>o.find(t=>e>=t.y0-1e-6&&e<=t.y1+1e-6),c=t.keyHeights.filter(e=>e>r&&e<n),l=Math.max(r,1.48),u=n>1.48?z(l,n,Math.max(2,Math.ceil((n-l)/.006))):[],d=[.../* @__PURE__ */ new Set([...i.seams??[],...i.scoop?[1.5]:[],...o.flatMap(e=>[e.y0,e.y1])])].sort((e,t)=>e-t),f=[...c,...u,...d,...o.flatMap(e=>z(e.y0,e.y1,Math.max(1,Math.round((e.y1-e.y0)/.025))))],p=[...[...dg([...rb(n,r,i.step).filter(e=>!f.some(t=>Math.abs(t-e)<i.step*.45)),...f,r,n].sort((e,t)=>e-t).filter(e=>e===r||e===n||e-r>.004&&n-e>.004&&!d.some(t=>Math.abs(t-e)<.004)).filter((e,t,n)=>t===0||e-n[t-1]>.0035),d.filter(e=>e>r&&e<n))].reverse().map(e=>({y:e,inner:!1})),{y:r-1e-4,inner:!0},{y:r+a,inner:!0}],m=i.off??0;R(e.B.garment,{us:[...ib(i.n,i.opening?[...i.colSeams??[],-.3,.3]:i.colSeams),Math.PI],vs:p.map((e,t)=>t),at:(e,r,a)=>{let o=p[Math.round(r)],c=i.opening?sb(e,i.opening.half(o.y)):e,l=i.scoop?ob(o.y,i.scoop.edge(c),n):o.y;return o.inner?t.at(c,o.y,m-.007,a):t.at(c,l,m+(s(ab(p,Math.round(r)))?.0022:0),a)},vKey:e=>{let t=p[Math.round(e)];return t.inner?-1e3-Math.round(e):t.y},paint:(e,n)=>{let r=p[Math.round(n)];if(r.inner)return{c:i.lining,kind:L.linen};let a=ab(p,Math.round(n)),o={...i.scoop&&a>1.5?i.scoop.paint:i.opening&&Math.abs(e)<.3&&a>i.opening.from?i.opening.paint:s(a)?.paint??i.paint(e,a)},c=t.foldAt(e,r.y);return c!==0&&(o.c=q(o.c,1+c*1.6)),o},weights:t=>X(t,e.m,{skirt:i.skirt,belly:!i.bellyOff}),uv:(e,t)=>{let n=p[Math.round(t)],r=n.inner?void 0:s(ab(p,Math.round(t)));return r?[(e+Math.PI)/(Math.PI*2)*(r.repeat??10),(n.y-r.y0)/(r.y1-r.y0)]:[e/(Math.PI*2)*8,n.y*4]}})}function cb(e,t,n){let r=rb(n.y1,n.y0,n.step??.04),i=typeof n.halfW==`number`?()=>n.halfW:n.halfW,a=[-1,-1,-.5,0,.5,1,1];R(e.B.garment,{us:a.map((e,t)=>t),vs:r,flip:!0,at:(e,r,o)=>{let s=a[Math.round(e)],c=Math.round(e)===0||Math.round(e)===a.length-1;t.at(n.theta0,r,0,nb);let l=Math.hypot(nb.x,nb.z)||.1,u=n.theta0+s*i(r)/l;return t.at(u,r,c?5e-4:n.lift,o)},paint:()=>n.paint,weights:t=>n.weights?n.weights(t):X(t,e.m,{skirt:t.y<.9}),uv:(e,t)=>[(t-n.y0)/(n.uvScale??.06),(a[Math.round(e)]+1)/2]})}function lb(e,t,n){let r=n.n??40,i=[n.y0,n.y0,...z(n.y0,n.y1,Math.max(2,Math.ceil((n.y1-n.y0)/.006))).slice(1,-1),n.y1,n.y1];R(e.B.garment,{us:[...B(r,-Math.PI),Math.PI],vs:i.map((e,t)=>t),flip:!0,at:(e,r,a)=>{let o=Math.round(r),s=i[o],c=o===0||o===i.length-1,l=(s-n.y0)/(n.y1-n.y0),u=c?Math.min(n.lift,.0015):n.lift+(n.bulge??0)*Math.sin(l*Math.PI);return t.at(e,s,u,a)},paint:()=>n.paint,weights:t=>n.weights?n.weights(t):X(t,e.m,{skirt:t.y<.9}),uv:(e,t)=>[(e+Math.PI)/(Math.PI*2)*(n.uvRepeat??10),(i[Math.round(t)]-n.y0)/(n.y1-n.y0)]})}let ub=new pg([[.905,.03],[.95,.034],[1.05,.042],[sv,.045],[1.25,.05],[1.35,.056],[ov,.062]]);function db(e,t,n){let r=e.m.w,i=t*e.m.shX,a=1.476,o=.927;n.type===`rolled`&&(o=1.0999999999999999),n.type===`puff`&&(o=1.13),n.type===`bell`&&(o=.88),n.type===`wide`&&(o=.9);let s=1.39,c=(e,t)=>{if(t>s){let r=Math.min(1,(t-s)/.08600000000000008),i=n.type===`slashed`||n.type===`puff`?.012*V(s,ov,t):0;return l(e,s)*Math.max(0,1-r**2.1)**.5+i*Math.sqrt(Math.max(0,1-r*r))}return l(e,t)},l=(e,t)=>{let i=ub.at(t)*r+.007;if(n.type===`puff`){let n=V(ov,1.13,t);i+=.022*Math.sin(Math.min(1,n*1.08)*Math.PI*.95+.15)+.004*Math.sin(e*9)}if(n.type===`slashed`&&t>1.18){let n=V(1.45,1.19,t),r=Math.sin(n*Math.PI)*.02+.01,a=Math.cos(e*7)>.45?-.012:.004*Math.cos(e*7*2);i+=r+(n>.08&&n<.92?a*Math.sin(n*Math.PI):0)}return n.type===`rolled`&&t<1.18&&(i+=.008),n.type===`bell`&&t<1.16&&(i+=V(sv,o,t)**1.6*.07),n.type===`wide`&&(i+=V(ov,o,t)**1.4*.05),i},u=e=>i+t*V(ov,sv,e)*.008-t*.024*V(s,a,e)**1.5,d=[],f=.035;n.cuff&&(n.type===`fitted`||n.type===`slashed`)&&d.push(o+f),n.type===`slashed`&&d.push(1.18);let p=[...z(0,1,7).map(e=>H(s,a,Math.sin(e*Math.PI/2))),...z(1.21,s,4),...z(1.1099999999999999,1.21,4),...z(o,1.1099999999999999,Math.max(2,Math.round((1.1099999999999999-o)/.05)))],m=[...dg([...new Set(p.map(e=>Math.round(e*1e5)/1e5))].filter(e=>e>=o&&e<=a).sort((e,t)=>e-t),d.filter(e=>e>o&&e<a))].reverse(),h=n.type===`bell`||n.type===`wide`,g=[...m.map(e=>({y:e,inner:!1})),{y:o-1e-4,inner:!0},{y:o+(h?.12:.02),inner:!0}],_=[...B(n.type===`slashed`?28:20,-Math.PI),Math.PI];if(R(e.B.garment,{us:_,vs:g.map((e,t)=>t),at:(e,t,n)=>{let r=g[Math.round(t)],i=r.inner?c(e,Math.max(r.y,o+.005))-.006:c(e,r.y),a=h&&r.y<1.16?-(V(sv,o,r.y)**2)*.03:0;return n.set(u(r.y)+Math.sin(e)*i,r.y,Math.cos(e)*i*1.04+a)},vKey:e=>{let t=g[Math.round(e)];return t.inner?-1e3-Math.round(e):t.y},paint:(t,r)=>{let i=Math.round(r),a={...g[i],y:ab(g,i)};return a.inner?{c:n.c2??q(n.c,.7),kind:L.linen}:n.cuff&&(n.type===`fitted`||n.type===`slashed`)&&a.y<o+f?n.cuffKind===L.embroidery?i8(n.cuff):{c:n.cuff,kind:n.cuffKind??n.kind}:n.type===`slashed`&&a.y>1.18&&a.y<1.46?Math.cos(t*7)>.45?{c:n.c2??e.C.linen,kind:L.linen}:{c:n.upper??n.c,kind:n.upperKind??n.kind}:n.type===`puff`?{c:q(n.c,.94+.06*Math.sin(t*9)),kind:n.kind}:{c:n.upper&&a.y>1.18?n.upper:n.c,kind:n.kind}},weights:n=>{let r=V(1.405,1.4649999999999999,n.y)*(1-V(e.m.shX-.025,e.m.shX+.025,Math.abs(n.x))),i=hv(n,t);return[Y.spine,r,...i.map((e,t)=>t%2?e*(1-r):e)]},uv:(e,t)=>{let r=Math.round(t),i=g[r].y,a=(e+Math.PI)/(Math.PI*2);return n.cuffKind===L.embroidery&&n.cuff&&!g[r].inner&&ab(g,r)<o+f?[a*6,(i-o)/f]:[a*3,i*6]}}),n.type===`rolled`||n.type===`puff`){let r=o,i=n.type===`rolled`?.028:.014;R(e.B.garment,{us:B(16),vs:z(0,Math.PI*2,8),wrapU:!0,flip:!0,at:(e,t,a)=>{let o=c(e,r+.02)+(n.type===`rolled`?.002:-.012)+i*.35*Math.cos(t),s=r+i*.5+Math.sin(t)*i*.5;return a.set(u(s)+Math.sin(e)*o,s,Math.cos(e)*o*1.04)},paint:()=>({c:q(n.c,.92),kind:n.kind}),weights:e=>hv(e,t)})}}function fb(e,t,n,r){let i=t*e.m.shX,a=1.1949999999999998,o=1.2449999999999999,s=t=>ub.at(t)*e.m.w+.0105,c=e=>i+t*V(ov,sv,e)*.008,l=[a,a,H(a,o,.5),o,o];R(e.B.garment,{us:B(18,-Math.PI),vs:l.map((e,t)=>t),wrapU:!0,flip:!0,at:(e,t,n)=>{let r=Math.round(t),i=l[r],a=s(i)-(r===0||r===4?.006:0);return n.set(c(i)+Math.sin(e)*a,i,Math.cos(e)*a*1.04)},paint:()=>n,weights:e=>hv(e,t)});let u=Math.cos(.8),d=-t*Math.sin(.8),f=t*Math.sin(.8),p=Math.cos(.8),m=[-1,-.5,0,.5,1],h=[...m.map(e=>({u:e,inner:!1})),...[...m].reverse().map(e=>({u:e,inner:!0}))],g=new j(c(a)+t*s(a)*.75,1.2149999999999999,-s(a)*.6);R(e.B.garment,{us:h.map((e,t)=>t),vs:z(0,1,16),wrapU:!0,at:(e,n,r)=>{let i=h[Math.round(e)],a=H(.019,.028,V(0,.8,n))*Math.sqrt(Math.max(4e-4,1-Math.max(0,(n-.88)/.12)**2)),o=Math.sin(n*7)*.007*n+(1-i.u*i.u)*.004+(i.inner?-.0014:.0014),s=i.u*a;return r.set(g.x+t*.012*n+u*s+f*o,g.y-n*.42,g.z-.012*n+d*s+p*o)},paint:e=>h[Math.round(e)].inner?r:n,weights:()=>[t===1?Y.shL:Y.shR,1]})}function pb(e,t,n,r){let i=r.lift??.004,a=t=>X(t,e.m);lb(e,t,{y0:n-r.h/2,y1:n+r.h/2,lift:i,paint:{c:r.c,kind:r.kind},n:30,bulge:.003,weights:a});let o=t.at(0,n,i+.006,new j),s=e.C.gold,c=(t,n,r=s,i,o=10,c=6)=>G(e.B.metal,t,n,()=>({c:r}),a,o,c,i);if(r.buckle===`frame`){let t=[],i=r.h*.75;for(let e=0;e<=16;e++){let r=e/16*Math.PI*2;t.push(new j(o.x+Math.cos(r)*.022,n+Math.sin(r)*i,o.z+.002))}W(e.B.metal,new U(t,32),{radius:()=>[.004,.004],paint:()=>({c:K(`#c8b07a`)}),weights:a,seg:6,steps:24})}else if(r.buckle===`round`){c(new j(o.x,n,o.z+.002),[.03,.03,.009]),G(e.B.metal,new j(o.x,n,o.z+.01),[.012,.012,.007],()=>({c:K(`#1f7a4a`)}),a,10,8);for(let e=0;e<8;e++){let t=e/8*Math.PI*2;c(new j(o.x+Math.cos(t)*.021,n+Math.sin(t)*.021,o.z+.009),[.004,.004,.003],K(`#f3e6b0`),void 0,6,4)}}else if(r.buckle===`plaques`)for(let o=-4;o<=4;o++){let c=o*.3,l=t.at(c,n,i+.004,new j);G(e.B.metal,l,[.012,r.h*.42,.004],()=>({c:s}),a,8,5,new mn(0,c,0))}else{let o=t.at(.35,n,i+.01,new j);G(e.B.garment,o,[.016,.014,.012],()=>({c:r.c,kind:r.kind}),a,10,7);for(let t of[-.008,.01]){let n=[o.clone(),new j(o.x+t,o.y-.1,o.z+.012),new j(o.x+t*1.4,o.y-r.hang,o.z+.016)];W(e.B.garment,new U(n,12),{radius:e=>[.007*hg(e,0,.1),.007*hg(e,0,.1)],paint:()=>({c:r.c,kind:r.kind}),weights:t=>X(t,e.m,{skirt:!0}),seg:7,steps:8})}}if(r.hang&&r.buckle!==`knot`){let a=[t.at(.08,n,i+.004,new j),t.at(.1,n-.1,i+.01,new j),t.at(.11,n-r.hang,i+.012,new j)];W(e.B.garment,new U(a,16,new j(0,0,1)),{radius:e=>[.0025,.012*(e>.95?.8:1)],paint:()=>({c:r.c,kind:r.kind}),weights:t=>X(t,e.m,{skirt:!0}),seg:6,steps:10}),c(a[2].clone().add(new j(0,-.006,.003)),[.009,.012,.004])}if(r.pouch){let r=-.95,a=t.at(r,n-.06,i+.02,new j),o=t=>X(t,e.m,{skirt:!0});G(e.B.garment,a,[.042,.05,.022],(t,n)=>({c:q(e.C.leather,.9+n.y*.1),kind:L.leather}),o,12,8,new mn(0,r,0)),G(e.B.garment,a.clone().add(new j(0,.03,0)).addScaledVector(new j(Math.sin(r),0,Math.cos(r)),.006),[.045,.022,.022],()=>({c:q(e.C.leather,.75),kind:L.leather}),o,10,6,new mn(0,r,0)),c(a.clone().add(new j(0,.012,0)).addScaledVector(new j(Math.sin(r),0,Math.cos(r)),.025),[.006,.006,.004])}if(r.scabbard){let r=t.at(1.35,n-.01,i+.025,new j),a=new j(.06,-1,-.45).normalize(),o=r.clone().addScaledVector(a,.78),c=e=>{let t=Math.min(1,Math.max(0,(r.y-e.y)/.7));return[Y.pelvis,1-t*.7,Y.skBL,t*.7]};W(e.B.garment,new U([r,r.clone().lerp(o,.5),o],20,new j(1,0,0)),{radius:e=>[.009*(1-e*.3),.026*(1-e*.45)*hg(e,.02,.06)],paint:()=>({c:K(`#2a1c14`),kind:L.leather}),weights:c,seg:10,steps:12});for(let t of[.04,.3]){let n=r.clone().lerp(o,t);G(e.B.metal,n,[.013,.006,.03],()=>({c:s}),c,8,5,new mn(-.42,0,0))}G(e.B.metal,o.clone().addScaledVector(a,-.03),[.011,.035,.018],()=>({c:s}),c,10,6,new mn(-.42,0,0));let l=a.clone().negate(),u=r.clone().addScaledVector(l,.012);G(e.B.metal,u,[.012,.009,.075],()=>({c:K(`#b8b4a8`)}),c,10,6,new mn(-.42,0,0));let d=u.clone().addScaledVector(l,.1);W(e.B.garment,new U([u,d],6),{radius:()=>[.011,.011],paint:()=>({c:K(`#3a2418`),kind:L.leather}),weights:c,seg:8,steps:4}),G(e.B.metal,d.clone().addScaledVector(l,.014),[.017,.017,.017],()=>({c:s}),c,10,8)}}function mb(e,t,n,r,i,a,o,s){let c=Math.max(3,Math.round((r-n)/.035)),l=[];for(let a=0;a<=c;a++){let u=H(r,n,a/c);t.at(0,u,0,nb);let d=Math.hypot(nb.x,nb.z),f=a%2?1:-1;if(l.push(t.at(f*i/d,u,o+.003,new j)),s)for(let n of[-1,1])G(e.B.metal,t.at(n*i/d,u,o+.002,new j),[.004,.004,.002],()=>({c:K(`#c9b27a`)}),t=>X(t,e.m),6,4)}W(e.B.garment,new U(l,c*6),{radius:()=>[.0022,.0022],paint:()=>({c:a,kind:L.linen}),weights:t=>X(t,e.m),seg:5,steps:c*5});let u=l[0];for(let t of[-1,1]){let n=[u,new j(u.x+t*.018,u.y+.01,u.z+.004),new j(u.x+t*.01,u.y-.004,u.z+.006),u.clone()];W(e.B.garment,new U(n,12),{radius:()=>[.0025,.0025],paint:()=>({c:a,kind:L.linen}),weights:t=>X(t,e.m),seg:5,steps:8})}}function hb(e,t,n,r,i,a){for(let o=0;o<i;o++){let s=H(r,n,o/Math.max(1,i-1)),c=t.at(0,s,a+.003,new j);G(e.B.metal,c,[.0065,.0065,.004],()=>({c:e.C.gold}),t=>X(t,e.m),8,6)}}function gb(e,t,n,r,i){if(n===`chain`)return _b(e,t,r??t);let a=[];for(let n=0;n<=40;n++){let r=-Math.PI+n/40*Math.PI*2,o=Math.cos(r),s=i?H(1.53,1.37,Math.max(0,o)**2.4):H(1.515,1.37,Math.max(0,o)**1.5),c=t.at(r,Math.max(s,1.36),.006,new j);if(i){let t=Math.hypot(c.x,c.z),n=i(Math.atan2(c.x,c.z),c.y)+.005;t>1e-4&&c.set(c.x*(n/t),c.y,c.z*(n/t));let a=new j(Math.sin(r)*.112*e.m.w,1.522,Math.cos(r)*.094*e.m.w+.004);c.lerp(a,1-V(.25,.6,o))}a.push(c)}let o=t=>X(t,e.m,{belly:!1});W(e.B.metal,new U(a,160),{radius:e=>{let t=.0024+.0012*Math.abs(Math.sin(e*Math.PI*32));return[t,t]},paint:()=>({c:e.C.gold}),weights:o,seg:5,steps:128});let s=t.at(0,1.35,.012,new j);n===`medallion`?(G(e.B.metal,s,[.026,.026,.006],(t,n)=>({c:q(e.C.gold,.9+n.z*.2)}),o,14,6),G(e.B.metal,s.clone().add(new j(0,0,.005)),[.015,.015,.004],()=>({c:q(e.C.gold,.75)}),o,12,6)):(G(e.B.metal,s,[.016,.02,.006],()=>({c:e.C.gold}),o,12,8),G(e.B.metal,s.clone().add(new j(0,0,.005)),[.011,.014,.007],()=>({c:K(`#1f8a52`)}),o,12,8))}function _b(e,t,n,r=1.515){let i=t=>X(t,e.m,{belly:!1}),a=[],o=(e,i)=>{let a=i<r?t:n,o=0,s=Math.PI/2,c=new j;for(let t=0;t<22;t++){let t=(o+s)/2;a.at(t,i,.01,c).x<Math.abs(e)?o=t:s=t}return a.at(o,i,.01,c),c.x=Math.sign(e||1)*Math.abs(c.x),c},s=e=>{let t=new j(Math.sin(e)*.112,1.53,Math.cos(e)*.086+l2(1.53)),r=n.at(e,1.53,.011,new j);return Math.hypot(r.x,r.z)>Math.hypot(t.x,t.z)?r:t};for(let e=0;e<=8;e++)a.push(s(-Math.PI+e/8*(Math.PI-1.2)));for(let e=1;e<20;e++){let t=-1+e/20*2;a.push(o(t*.13*(1-.3*(1-t*t)),H(1.52,1.335,(1-t*t)**.6)))}for(let e=0;e<=8;e++)a.push(s(1.2+e/8*(Math.PI-1.2)));let c=new U(a,80);W(e.B.metal,c,{radius:e=>{let t=+(e*46%1<.55);return[t?.0058:.0034,t?.0026:.0034]},paint:t=>({c:q(e.C.gold,t*46%1<.55?1.05:.8)}),weights:i,seg:6,steps:92});let l=t.at(0,1.32,.014,new j);G(e.B.metal,l,[.022,.026,.006],(t,n)=>({c:q(e.C.gold,.9+n.z*.2)}),i,4,6),G(e.B.metal,l.clone().add(new j(0,0,.005)),[.01,.012,.006],()=>({c:K(`#9a1a22`)}),i,12,8);for(let t of[-.009,0,.009])G(e.B.metal,l.clone().add(new j(t,-.031-(t?0:.004),.002)),[.0042,.0042,.0042],()=>({c:K(`#efe9dc`)}),i,8,6)}let e8=/* @__PURE__ */ new Map;function t8(e,t=-1/0,n=!0){let r=n?e8.get(e):void 0;if(r)return r;let i=/* @__PURE__ */ new Float32Array(11808),a=e=>(Math.floor((e+Math.PI)/(Math.PI*2)*96)%96+96)%96;for(let n=0;n<e.length;n+=3){let r=e[n],o=e[n+1],s=e[n+2];if(o<t)continue;let c=Math.max(0,Math.min(122,Math.floor(o/.015)))*96+a(Math.atan2(r,s));i[c]=Math.max(i[c],Math.hypot(r,s))}let o=(e,t,n=1)=>{let r=a(e),o=Math.floor(t/.015),s=0;for(let e=-n;e<=n;e++)if(!(o+e<0||o+e>=123))for(let t=-n;t<=n;t++)s=Math.max(s,i[(o+e)*96+(r+t+96)%96]);return s};return n&&e8.set(e,o),o}function n8(e,t,n,r,i,a){let o=e.m.w,s=e.m.shX+.075*o,c=new pg([[.38,s+.16],[.8,s+.1],[1.2,s+.05],[ov,s+.012],[1.5,s-.06],[1.545,.09]]),l=new pg([[.38,.33*o],[.8,.26*o],[1.2,.18*o],[ov,.15*o],[1.5,.12],[1.545,.085]]),u=e=>H(1.7,.25,V(1.36,1.54,e)),d=[...rb(1.545,.38,.065,z(1.31,1.53,11))].reverse(),f=z(-1,1,16),p=[...f.map(e=>({u:e,inner:!1})),...[...f].reverse().map(e=>({u:e,inner:!0}))],m=(e,t,n,r)=>{let i=u(t),a=Math.PI+e*(Math.PI-i),o=c.at(t),s=l.at(t),d=V(1.3,.38,t),f=1+.05*d*Math.sin(e*14),p=Math.max(0,-Math.cos(a))**2*V(1.47,1.545,t)*.045;return r.set(Math.sin(a)*(o*f-n),t-p,Math.cos(a)*(s*f-n)-.01-d*.04)},h=/* @__PURE__ */ new Map;if(a){let e=new j;for(let t of f){let n=0;for(let r of d){m(t,r,0,e);let i=Math.hypot(e.x,e.z),o=Math.max(a(Math.atan2(e.x,e.z),e.y)+.017,n);h.set(`${t}|${r}`,i>1e-4&&i<o?o/i:1),n=o-.004}}}let g=(e,t)=>{if(!a)return 1;let n=Math.max(0,Math.min(f.length-2,Math.floor((e+1)/2*(f.length-1)))),r=0;for(;r<d.length-2&&d[r+1]>t;)r++;let i=Math.max(0,Math.min(1,(e-f[n])/(f[n+1]-f[n]))),o=Math.max(0,Math.min(1,(d[r]-t)/(d[r]-d[r+1]))),s=(e,t)=>h.get(`${f[e]}|${d[t]}`)??1;return H(H(s(n,r),s(n+1,r),i),H(s(n,r+1),s(n+1,r+1),i),o)},_=(e,t,n)=>{m(e,t,0,n);let r=g(e,t);return n.x*=r,n.z*=r,n},v=new j,y=new j,b=new j,x=(e,t,n,r)=>{if(_(e,t,r),!n)return r;_(Math.min(1,e+.01),t,v).sub(_(Math.max(-1,e-.01),t,b)),_(e,Math.min(1.545,t+.01),y).sub(_(e,t-.01,b)),b.crossVectors(v,y).normalize(),b.x*r.x+b.z*r.z<0&&b.negate();let i=V(1.545,1.52,t),a=Math.hypot(r.x,r.z)||1;return b.set(H(r.x/a,b.x,i),H(0,b.y,i),H(r.z/a,b.z,i)).normalize(),r.addScaledVector(b,-.009)};R(e.B.garment,{us:p.map((e,t)=>t),vs:d,wrapU:!0,at:(e,t,n)=>{let r=p[Math.round(e)];return x(r.u,t,r.inner,n)},paint:(e,r)=>{let a=p[Math.round(e)];return a.inner?{c:n,kind:L.linen}:{c:q(t,1+.12*V(1.3,.38,r)*Math.sin(a.u*14)),kind:i}},weights:e=>{let t=V(1.53,1.28,e.y),n=V(1.12,.82,e.y);return[Y.spine,1-t,Y.cloak,t*(1-n),Y.cloakLow,t*n]}});for(let t of[-1,1])G(e.B.metal,new j(t*.035,1.505,.075),[.012,.012,.005],()=>({c:e.C.gold}),()=>[Y.spine,1],10,6);if(r!==`none`){let t=K(r===`ermine`?`#f2eee6`:`#6a4a30`),n=K(r===`ermine`?`#141210`:`#4a3220`),i=e.m.shX+.06*o,a=t8(e.B.garment.pos,1.15,!1),s=(e,t,n)=>{let r=Math.abs(Math.sin(e)),s=Math.cos(e),c=Math.min(1,t/.62)**.6,l=H(.08,i,c),u=H(.075,.14*o+.025,c)+(s>0?.008:0),d=1.558-t*H(.22,.17,r)-Math.max(0,s)*t*.04,[f,p]=mg(e,l,u,2.4);n.set(f,d,p);let m=Math.hypot(f,p),h=a(Math.atan2(f,p),d)+.018;return m>1e-4&&m<h&&n.set(h/m*f,d,h/m*p),n};R(e.B.garment,{us:B(30,-Math.PI),vs:z(0,1,5),wrapU:!0,at:(e,t,n)=>s(e,t,n),paint:()=>({c:t,kind:L.fur,c2:n}),weights:t=>X(t,e.m,{belly:!1}),uv:(e,t)=>[(e+Math.PI)*2.2,t*1.2]});let c=[];for(let e=0;e<=36;e++)c.push(s(-Math.PI+e/36*Math.PI*2,1,new j));c[36]=c[0].clone(),W(e.B.garment,new U(c,72),{radius:()=>[.018,.018],paint:()=>({c:t,kind:L.fur,c2:n}),weights:t=>X(t,e.m,{belly:!1}),seg:7,steps:36,uv:(e,t)=>[e*30,t]})}}function r8(e,t,n,r,i,a){let o=r-.014,s=[...z(n,o,3),o,...z(o,r,2).slice(1),r,r-.02];R(e.B.garment,{us:B(28,-Math.PI),vs:s.map((e,t)=>t),wrapU:!0,flip:!0,at:(i,a,o)=>{let c=Math.round(a),l=s[c],u=c===s.length-1;t.at(i,n,.004,nb);let d=V(n,n+.035,l),f=H(Math.hypot(nb.x,nb.z),c2(e.head.s,l)+.0025+Math.min(.035,l-n)*.012-V(r-.03,r,l)*.0012,d)-(u?.004:0);return o.set(Math.sin(i)*f,l,H(Math.cos(i)*f,Math.cos(i)*f*1.02+l2(l),d))},paint:(e,t)=>{let n=Math.round(t);return s[n]>=o&&n>3?a:i},weights:e=>rx(e,n,r),uv:(e,t)=>[(e+Math.PI)/(Math.PI*2)*10,Math.min(1,Math.max(0,(s[Math.round(t)]-o)/(r-o)))]})}let i8=e=>({c:J(q(e,.34),K(`#140f0c`),.25),kind:L.embroidery,c2:J(e,K(`#ffe9a8`),.3)});function a8(e,t,n,r,i){let a=tb(e.m,.012+(i.hipsEase??0)),o=new pg(a.map(e=>[e.y,e.rx])),s=new pg(a.map(e=>[e.y,e.zf])),c=new pg(a.map(e=>[e.y,e.zb])),l=e.m.w,u=i.fit??.9,d=[],f=(e,t,n,r)=>d.push({y:e,rx:t,zf:n,zb:r});f(t,o.at(t)+.004,s.at(t)+.004,c.at(t)+.004),u<t-.05&&f(u,o.at(u)+.006,s.at(u)+.006,c.at(u)+.006);let p=o.at(Math.min(u,.9))+.006,m=Math.min(u,t)-n;for(let e of[.3,.62,1]){let n=Math.min(u,t)-m*e,a=H(p,r*l,e**.85);f(n,a,a*(i.zf??.86),a*.9)}let h=new pg([[n-.1,i.amp],[n,i.amp],[H(n,Math.min(u,t),.6),i.amp*.4],[Math.min(u,t)-.02,0],[t+.1,0]]);return new eb(d,{n:i.folds,amp:h,phase:.4},i.train??0)}function o8(e,t,n,r,i){let a=tb(e.m,r),o=a.find(e=>e.y>1.25&&e.y<1.32),s=a.find(e=>e.y===.94),c=e=>i.waisted?e:{...e,rx:Math.max(e.rx,o.rx*.97),zf:Math.max(e.zf,o.zf*.96),zb:Math.max(e.zb,o.zb*.99)},l=a.filter(e=>e.y>.9).map(e=>e.y<1.25?c(e):e),u=c(s);for(let r of[.3,.65,1]){let i=H(u.rx,n*e.m.w,r);l.push({y:H(.94,t,r),rx:i,zf:Math.max(i*.86,H(u.zf,i*.86,r)),zb:Math.max(i*.9,H(u.zb,i*.9,r))})}let d=new pg([[t-.1,i.amp],[t,i.amp],[H(t,.95,.6),i.amp*.45],[1,i.amp*(i.waisted?.12:.25)],[1.24,0],[1.6,0]]);return new eb(l,{n:i.folds,amp:d,phase:.4})}function s8(e,t){switch(e){case`surcoat`:case`riding_coat`:case`mail`:return`tall_boots`;case`plate`:return`shoes`;case`nightshirt`:case`bathing_shift`:return`bare`;case`doublet`:return t?`tall_boots`:`poulaines`;case`tunic`:case`smock`:case`sailor`:case`hooded_tunic`:return`boots`;case`gown`:case`court_dress`:case`cotehardie`:return`poulaines`;default:return`shoes`}}function c8(e){let{m:t,C:n,B:r}=e,i=t.w,a=tb(t,0).map(e=>{if(t.female)return e;let n=e.y>=1.2?1:e.y>=1?.9+.1*V(1,1.2,e.y):.9+.04*V(1,.82,e.y);return{...e,rx:e.rx*n,zf:e.zf*(e.y<1.15&&e.y>.9?.93:1)}}),o=new eb([{y:.73,rx:.05*i,zf:.04*i,zb:.05*i},{y:.77,rx:.12*i,zf:.085*i,zb:.11*i},...a]),s=n.skin,c=[.../* @__PURE__ */ new Set([...z(.73,1.548,92),...z(1,1.07,10),...z(1.44,1.52,10),...a.map(e=>e.y)])].sort((e,t)=>e-t).filter((e,t,n)=>t===0||e-n[t-1]>.0025),l={w:i,female:t.female,mature:t.mature},u=new j,d=J(s,K(`#8a4a3c`),.32);R(r.bare,{us:B(96,-Math.PI),vs:[...c].reverse(),wrapU:!0,at:(e,n,r)=>{o.at(e,n,0,u);let a=_6(u,Math.sin(e),t.shX)*Math.exp(-(((n-1.4)/.058)**2))*.034*i;return o.at(e,n,h6(u,Math.cos(e),l)+a,r)},paint:(e,t)=>{o.at(e,t,0,u);let{k:n,nipple:r}=g6(u,Math.cos(e),l);return{c:q(J(s,d,r),n),kind:L.linen}},weights:e=>{let n=X(e,t,{}),r=V(.075*i,.035*i,Math.hypot(Math.abs(e.x)-t.shX,e.z))*V(1.38,1.43,e.y),a=_6(e,Math.sign(e.x)*Math.min(1,Math.abs(e.x)/(Math.hypot(e.x,e.z)||1)),t.shX)*r*.75,o=e.z/(Math.hypot(e.x,e.z)||1),s=V(.95,.8,e.y)*V(.005,.05,Math.abs(e.x))*H(.35,.75,V(-.6,.6,o));if(a<=.01&&s<=.01)return n;let c=1-a-s,l=n.map((e,t)=>t%2?e*c:e);return a>.01&&l.push(e.x>0?Y.shL:Y.shR,a),s>.01&&l.push(e.x>0?Y.hipL:Y.hipR,s),l},uv:()=>[.02,.5]});for(let e of[1,-1]){let n=e*t.shX,a=.03*i,o=ov+a*.98,c=e=>V(1.3699999999999999,ov,e),l=e=>{if(e>1.44)return Math.sqrt(Math.max(0,a*a-(e-ov)**2));let n=ub.at(e)*i*H(.95,.9,V(1.3399999999999999,ov,e))+.005*i*Math.exp(-(((e-1.38)/.05)**2));return H(H(p2.at(Math.max(cv,e))*t.w*.99*(1-.4*V(.913,.895,e)),n,V(1.1199999999999999,1.22,e)),a,c(e))},u=t=>n+e*V(ov,sv,t)*V(.9850000000000001,1.1199999999999999,t)*.008,d=[.../* @__PURE__ */ new Set([.895,.907,cv,...z(.935,1.42,12),...z(1.0799999999999998,1.24,16),...z(1.38,ov,5),...z(ov,o,4)])].sort((e,t)=>t-e).filter((e,t,n)=>t===0||n[t-1]-e>.004);R(r.bare,{us:B(18,-Math.PI),vs:d,wrapU:!0,at:(e,t,n)=>{let r=l(t);return n.set(u(t)+Math.sin(e)*r*(t<1.16?m2(t):H(.92,1,V(sv,1.22,t))),t,Math.cos(e)*r)},paint:()=>({c:s,kind:L.linen}),weights:t=>{let n=h2(t.y);return n>0?[e===1?Y.elL:Y.elR,1-n,e===1?Y.wrL:Y.wrR,n]:hv(t,e)},uv:()=>[.02,.5]});let f=e*t.hipX;R(r.bare,{us:B(18,-Math.PI),vs:[.92+.05,.92,.86,.8,.72,.64,.58,...z(.55,.37,18),.36,.28,.2,.12,.09,.075,.06,.04,.02],wrapU:!0,at:(t,n,r)=>{let a=uv.at(Math.max(.06,n))*(n>.5?i:1)*H(1,.7,V(.86,.92+.05,n));Math.sin(t)*e<0?a+=.005*Math.exp(-(((n-.078)/.012)**2))*Math.exp(-(((t*e+Math.PI/2-.3)/.55)**2)):a+=.0045*Math.exp(-(((n-.066)/.012)**2))*Math.exp(-(((t*e-Math.PI/2+.3)/.55)**2)),a+=.006*Math.exp(-(((n-(.46+.012))/.026)**2))*Math.max(0,Math.cos(t))**2;let o=Math.cos(t)<0&&n>.15&&n<.45?1+.08*-Math.cos(t)*Math.sin((n-.15)/.3*Math.PI):1;return r.set(f+Math.sin(t)*a-(n>.5?e*.004:0),n,Math.cos(t)*a*1.05*o)},paint:()=>({c:s,kind:L.linen}),weights:t=>dv(t,e),uv:()=>[.02,.5]})}}function l8(e,t,n){if(n!==`parti`&&n!==`striped`)return 0;let r=(t,n)=>{let r=e.col[t*3],i=e.col[t*3+1],a=e.col[t*3+2],o=n.r*n.r+n.g*n.g+n.b*n.b;if(o<1e-8)return r+i+a<1e-4;let s=(r*n.r+i*n.g+a*n.b)/o;if(s<.8||s>1.2)return!1;let c=.05*Math.max(n.r,n.g,n.b)+.0015;return Math.abs(r-s*n.r)<c&&Math.abs(i-s*n.g)<c&&Math.abs(a-s*n.b)<c},i=(e,t,n)=>{e[t*3]=n.r,e[t*3+1]=n.g,e[t*3+2]=n.b},a=n===`parti`?L.parti:L.striped,o=0;for(let s=0;s<e.vertexCount;s++){let c=e.kind[s];if(c===L.wool||c===L.linen||c===L.velvet){if(r(s,t.tunic)){let n=(e.col[s*3]+e.col[s*3+1]+e.col[s*3+2])/Math.max(1e-6,t.tunic.r+t.tunic.g+t.tunic.b);e.kind[s]=a,i(e.col2,s,t.accent.clone().multiplyScalar(n)),o++}else if(n===`parti`&&r(s,t.legs)&&!t.legs.equals(t.accent)){let n=new mi(e.col[s*3],e.col[s*3+1],e.col[s*3+2]),r=(n.r+n.g+n.b)/Math.max(1e-6,t.legs.r+t.legs.g+t.legs.b);e.kind[s]=a,i(e.col,s,t.accent.clone().multiplyScalar(r)),i(e.col2,s,n),o++}}}return o}function u8(e){let{look:t,C:n,m:r}=e,i=t.outfit,a=e.noble,o=a||i===`gown`||i===`surcoat`?L.velvet:i===`smock`?L.linen:L.wool,s=i===`apron_dress`&&!r.female,c=[`robe`,`kirtle`,`apron_dress`,`cotehardie`,`gown`,`court_dress`,`mage_robe`,`square_gown`,`nightshirt`].includes(i)&&!s,l=s?`boots`:s8(i,a),u=L.wool,d=n.legs;i===`surcoat`&&(d=q(n.legs,.7)),i===`mail`&&(d=q(n.legs,.75));let f=i===`nightshirt`||i===`bathing_shift`;switch(f&&(d=n.skin),t4(e.B,r,n,l,f?L.linen:u,!c,d),i){case`tunic`:return ox(e,o);case`smock`:return sx(e);case`doublet`:return dx(e,o);case`robe`:return fx(e,o);case`surcoat`:return t5(e);case`kirtle`:return px(e,o);case`apron_dress`:return s?hx(e):mx(e);case`cotehardie`:return gx(e,o);case`gown`:return _x(e);case`riding_coat`:return ex(e,!1);case`court_dress`:return ex(e,!0);case`mail`:return r5(e);case`sailor`:return i5(e);case`mage_robe`:return a5(e);case`plate`:return m8(e);case`hooded_tunic`:return h8(e,o);case`square_gown`:return _8(e,o);case`nightshirt`:return lx(e);case`bathing_shift`:return ux(e)}}function d8(e){let t=e.C.tunic,n=t.r*.3+t.g*.55+t.b*.15<.035,r=K(n?`#2c2e33`:`#b7bcc3`),i=K(`#d2a94e`);return{steel:r,gilt:i,edge:n||e.noble?i:q(r,.8)}}function f8(e,t,n,r,i,a,o={}){for(let s of[!1,!0])R(e.B.metal,{us:n,vs:r,wrapU:o.wrapU,flip:s!==!!o.up,at:(e,t,n)=>i(e,t,s?-.0025:0,n),paint:(e,n)=>s?{c:q(t.steel,.45)}:o.paint?o.paint(e,n):{c:t.steel},weights:e=>a(e)})}function p8(e,t,n,r,i=.0042,a=!1){let o=new U(a?[...t,t[0],t[1]]:t,Math.max(8,t.length*2));W(e.B.metal,o,{radius:()=>[i,i],paint:(e,t)=>({c:q(n,.85+.25*Math.max(0,Math.sin(t)))}),weights:r,seg:6,steps:Math.max(8,t.length*2),span:a?[0,t.length/(t.length+1)]:void 0})}function m8(e){let{C:t,m:n}=e,r=d8(e),i=n.w;Q(e,new eb(tb(n,.012,.004)),1.56,.93,{n:32,step:.04,paint:()=>({c:n5,kind:L.mail}),lining:q(n5,.4)}),Q(e,a8(e,.97,.64,.24,{folds:6,amp:.012,fit:.97,hipsEase:.012}),.97,.64,{n:36,step:.05,skirt:!0,paint:()=>({c:n5,kind:L.mail}),lining:q(n5,.4)});for(let t of[1,-1])db(e,t,{type:`fitted`,c:n5,kind:L.mail,cuff:null});let a=new eb(tb(n,.03,.012)),o=e=>H(.17*i,.128*i,V(1.24,1.47,e))+.03,s=e=>Math.atan2(Math.sin(e),Math.cos(e)),c=e=>{let t=Math.abs(s(e));return 1.48-.18*Math.exp(-(((t-1.57)/.42)**2))-.012*Math.exp(-((t/.5)**2))},l=e=>.962-.016*Math.max(0,Math.cos(e))**6,u=(e,t,n,r)=>{a.at(e,t,0,r),r.x=Math.sign(r.x)*Math.min(Math.abs(r.x),o(t)*Math.abs(Math.sin(e))+Math.abs(r.x)*0)||r.x;let i=Math.hypot(r.x,r.z)||1,c=Math.max(0,Math.cos(e)),l=(i+(.014*Math.exp(-(((t-1.22)/.15)**2))*c**1.4+.0045*Math.exp(-((s(e)/.07)**2))*V(1,1.12,t)*V(1.47,1.36,t))+n)/i;return r.set(r.x*l,t,r.z*l)},d=e=>X(e,n),f=B(64,-Math.PI);f8(e,r,f,z(0,1,18),(e,t,n,r)=>u(e,H(l(e),c(e),t),n,r),d,{wrapU:!0,up:!0});let p=(e,t)=>f.map(n=>u(n,e(n),t,new j));p8(e,p(c,.001),r.edge,d,.0045,!0),p8(e,p(l,.001),r.edge,d,.0042,!0);let m=h4(128);R(e.B.metal,{us:z(-1,1,80),vs:z(1.1,1.42,80),flip:!0,at:(e,t,n)=>{let r=Math.min(127,Math.floor((e+1)/2*128)),i=Math.min(127,Math.floor((t-1.1)/.31999999999999984*128)),a=m[i*128+r]/255;return u(e*.56,t,9e-4+a*.0022,n)},paint:(e,t)=>{let n=Math.min(127,Math.floor((e+1)/2*128)),i=Math.min(127,Math.floor((t-1.1)/.31999999999999984*128)),a=m[i*128+n]/255;return{c:a>.45?q(r.gilt,.9+.2*a):r.steel}},weights:d});let h=e=>{let t=V(1.5,1.575,e.y)*.75;return[Y.spine,1-t,Y.neck,t]};for(let t=0;t<3;t++){let n=1.465+t*.036,a=n+.046;f8(e,r,B(40,-Math.PI),z(0,1,4),(r,o,s,c)=>{let l=H(n,a,o),u=c2(e.head.s,Math.min(l,1.6))+.017-t*.002,d=V(1.53,1.465,l),[f,p]=mg(r,H(u,.12*i+.04,d)+.004*(1-o)+s,H(u,.085*i+.045,d)+.004*(1-o)+s,2.2);return c.set(f,l,p+l2(Math.min(l,1.6))*(1-d))},h,{wrapU:!0,up:!0})}let g=(e,t)=>{let r=V(1.405,1.4649999999999999,e.y)*(1-V(n.shX-.025,n.shX+.025,Math.abs(e.x))),i=hv(e,t);return[Y.spine,r,...i.map((e,t)=>t%2?e*(1-r):e)]},_=e=>ub.at(e)*i;for(let t of[1,-1]){let a=new j(t*(n.shX-.03*i),1.44,-.006),o=[[0,.78],[.66,1.16],[1.04,1.52],[1.4,1.86],[1.74,2.2]],s=(e,r,o,s,c)=>{let l=V(1,2.2,r),u=H(.112*i+.01,_(1.38)+.03,l)+o+s,d=H(a.x,t*(n.shX+.004),l),f=H(.62,1,V(.2,1.6,r));return c.set(d+t*u*Math.sin(r)*Math.cos(e),a.y+.012+u*Math.cos(r)*f,a.z+u*Math.sin(r)*Math.sin(e)*1.06)};o.forEach(([n,i],a)=>{let c=(o.length-a)*.0032,l=H(1.95,2.5,a/(o.length-1));f8(e,r,z(-l,l,24),z(n,i,6),(e,t,n,r)=>s(e,t,c,n,r),e=>g(e,t)),p8(e,z(-l,l,24).map(e=>s(e,i,c,.001,new j)),a===o.length-1?r.edge:q(r.steel,.8),e=>g(e,t),a===o.length-1?.004:.0025)});let c=e=>t*n.shX+t*V(ov,sv,e)*.008,l=(n,i,a)=>{let o=new U(z(i,n,8).map(e=>new j(c(e),e,0)),16);W(e.B.metal,o,{radius:e=>{let t=a(H(i,n,e));return[t*1.04,t]},paint:(e,t)=>({c:q(r.steel,.9+.12*Math.cos(t))}),weights:e=>hv(e,t),seg:18,steps:12});for(let o of[n,i])p8(e,B(18,0).map(e=>new j(c(o)+Math.sin(e)*(a(o)+.0015),o,Math.cos(e)*(a(o)+.0015)*1.04)),r.edge,e=>hv(e,t),.0032,!0)};l(1.21,1.365,e=>_(e)+.017),l(.9550000000000001,1.1099999999999999,e=>p2.at(e)*i*H(.9,1,V(cv,sv,e))+.016);let u=e=>hv(e,t);G(e.B.metal,new j(c(sv),sv,-.012),[_(sv)+.022,.06,_(sv)+.03],(e,t)=>({c:q(r.steel,.82+.25*Math.max(0,t.y*.3-t.z*.7))}),u,18,10),G(e.B.metal,new j(c(sv)+t*(_(sv)+.03),1.164,-.004),[.006,.042,.042],(e,t)=>({c:Math.abs(t.x)<.5?r.edge:q(r.steel,.95)}),u,16,8);let d=new U(z(.9650000000000001,.885,5).map(e=>new j(c(e),e,0)),8);W(e.B.metal,d,{radius:e=>{let t=H(.044,.056,e)*i;return[t*1.08,t]},paint:()=>({c:r.steel}),weights:e=>hv(e,t),seg:18,steps:6}),p8(e,B(18,0).map(e=>new j(c(.885)+Math.sin(e)*.057*i,.885,Math.cos(e)*.057*i*1.08)),r.edge,e=>hv(e,t),.003,!0)}let v=e=>X(e,n,{skirt:!0});for(let t=0;t<3;t++){let n=.962-t*.034,i=n-.044,o=.004+t*.006;f8(e,r,B(56,-Math.PI),z(0,1,3),(e,t,r,s)=>{a.at(e,.95,0,s);let c=Math.hypot(s.x,s.z)||1,l=(c+o+t*.008+r)/c;return s.set(s.x*l,H(n-.016*Math.max(0,Math.cos(e))**6,i-.016*Math.max(0,Math.cos(e))**6,t),s.z*l)},v,{wrapU:!0,up:!0});let s=f.map(e=>{let t=a.at(e,.95,0,new j),n=Math.hypot(t.x,t.z)||1,r=(n+o+.009)/n;return t.set(t.x*r,i-.016*Math.max(0,Math.cos(e))**6,t.z*r)});t===2&&p8(e,s,r.edge,v,.0035,!0)}for(let t of[1,-1]){let a=t*n.hipX,o=e=>uv.at(e)*(e>.5?i:1),s=e=>a-(e>.5?t*.004:0),c=e=>e<.4&&e>.12?-.006:0,l=e=>{let n=gv(e,t);return[Y.pelvis,.45,...n.map((e,t)=>t%2?e*.55:e)]};for(let n=0;n<4;n++){let i=.87-n*.05,a=i-.058;f8(e,r,z(-1.15,1.15,14),z(0,1,3),(e,r,c,l)=>{let u=H(i,a,r),d=o(.84)+.05+(3-n)*.003+r*.004+c;return l.set(s(.8)+Math.sin(e)*d*1.05+t*.012,u,Math.cos(e)*d*.9+.012)},l),n===3&&p8(e,z(-1.15,1.15,14).map(e=>new j(s(.8)+Math.sin(e)*(o(.84)+.0545)*1.05+t*.012,a,Math.cos(e)*(o(.84)+.0545)*.9+.012)),r.edge,l,.0035)}let u=(n,i,a,o)=>{let l=new U(z(i,n,10).map(e=>new j(s(e),e,c(e))),20);if(W(e.B.metal,l,{radius:e=>{let t=a(H(i,n,e));return[t*1.06,t]},paint:(e,t)=>({c:q(r.steel,.9+.12*Math.cos(t))}),weights:e=>dv(e,t),seg:20,steps:14}),o)for(let o of[n,i])p8(e,B(20,0).map(e=>new j(s(o)+Math.sin(e)*(a(o)+.0015),o,c(o)+Math.cos(e)*(a(o)+.0015)*1.06)),r.edge,e=>dv(e,t),.0032,!0)};u(.53,.83,e=>o(e)+.016,!0),u(.075,.4,e=>o(e)+.014+.012*V(.16,.075,e),!0);let d=o(.46)+.01;G(e.B.metal,new j(s(.46),.46,d-.016),[o(.46)+.016,.055,.034],(e,t)=>({c:q(r.steel,.82+.25*Math.max(0,t.y*.4+t.z*.6))}),e=>dv(e,t),18,10),G(e.B.metal,new j(s(.46)+t*(o(.46)+.018),.464,.01),[.006,.045,.045],(e,t)=>({c:Math.abs(t.x)<.5?r.edge:q(r.steel,.95)}),e=>dv(e,t),16,8);let f=new pg([[0,.016],[.06,.028],[.25,.032],[.5,.037],[.7,.044],[.82,.041],[.92,.031],[.98,.016],[1,.006]]),p=new pg([[0,.04],[.06,.078],[.25,.104],[.45,.09],[.66,.062],[.85,.05],[.96,.038],[1,.03]]),m=(e,n,r,i)=>{let o=V(.86,1,n)*.01,s=.012+o+.006,c=Math.max(s+.01,p.at(n)+o*.5),l=.0016*(1-(n-.3)/.7*6%1),u=f.at(n)*Math.sqrt(Math.max(0,1-((n-.5)/.5)**8))+.006+l+r,d=c-s+.006+l+r;return i.set(a+t*.006*n+Math.sin(e)*u,s+Math.cos(e)*d,-.064+.202*n+(n>.97?.004:0))},h=z(.3,1,24);f8(e,r,z(-1.5,1.5,14),h,m,e=>dv(e,t),{paint:(e,t)=>({c:(t-.3)/.7*6%1>.82?q(r.steel,.7):r.steel})})}pb(e,new eb(tb(n,.052,.012)),.9,{h:.032,c:K(`#1d1512`),kind:L.leather,buckle:`round`,pouch:!1,scabbard:!0,lift:.004}),o5(e)}function h8(e,t){let{C:n,m:r}=e,i=new eb(tb(r,.013,.004)),a=a8(e,1,.58,.24,{folds:9,amp:.055,fit:.93}),o=e.look.headwear!==`hood`&&e.look.headwear!==`mail_coif`&&!e.look.cloak;Q(e,i,1.55,.93,{n:48,step:.03,paint:()=>({c:n.tunic,kind:t}),lining:q(n.tunic,.55)}),Q(e,a,1,.58,{n:96,step:.05,skirt:!0,paint:()=>({c:n.tunic,kind:t}),lining:q(n.tunic,.55),bands:[{y0:.58,y1:.6499999999999999,paint:i8(n.trim),repeat:12},{y0:.6499999999999999,y1:.6619999999999999,paint:{c:n.accent,kind:t}}]}),o||nx(e,i,1.554,{c:q(n.tunic,.85),kind:t});for(let r of[1,-1])db(e,r,{type:`fitted`,c:n.tunic,kind:t,cuff:n.accent,cuffKind:t});pb(e,i,.975,{h:.026,c:e.noble?K(`#2a1c14`):n.leather,kind:L.leather,buckle:e.noble?`plaques`:`frame`,pouch:!e.noble,hang:.12}),o&&g8(e,i,e.noble?L.velvet:L.wool),o5(e)}function g8(e,t,n){let{C:r,m:i}=e,a=r.accent,o=1.578,s=i.shX+.05*i.w,c=new j,l=(e,n)=>(t.at(e,Math.min(n,1.545),0,c),Math.hypot(c.x,c.z)),u=(t,n)=>{let r=0;for(let e=o;e>=n-1e-6;e-=.01)r=Math.max(r,l(t,e));let i=V(o,1.37,n),a=s*Math.abs(Math.sin(t))**1.6*V(1.568,1.508,n),c=c2(e.head.s,Math.min(n,1.62)),u=V(o,1.5030000000000001,n),d=c+.014+.012*Math.sin(Math.PI*Math.min(1,u*1.6)),f=l(t,Math.min(n,1.55))+(n>1.55?.004:.008);return Math.max(H(d,Math.max(r,d),V(1.548,1.488,n)),a,f)+.012*V(1.528,1.478,n)+.012*i},d=e=>l2(Math.min(e,1.62))*V(1.488,1.558,e),f=e=>.024*Math.max(0,Math.cos(e*9))**.6,p=(e,t)=>{let n=H(1.34,1.3800000000000001,Math.abs(Math.sin(e)))-f(e);return H(o,n,t)},m=z(0,1,12),h=z(0,Math.PI*2,64),g=e=>{let t=V(1.48,1.575,e.y)*.7;return[Y.spine,1-t,Y.neck,t]};for(let t of[!1,!0])R(e.B.garment,{us:h,vs:m,wrapU:!0,flip:t,at:(e,n,r)=>{let i=p(e,n),a=u(e,i)-(t?.004:0),[o,s]=mg(e,1,1,2);return r.set(o*a,i,s*a+d(i))},paint:(i,o)=>t?{c:q(a,.5),kind:L.linen}:o>.9?e.noble?i8(r.trim):{c:r.trim,kind:n}:{c:o<.2?q(a,.9+.1*Math.sin(o*30)):a,kind:n},weights:g});let _=z(-1,1,16),v=z(0,1,10);R(e.B.garment,{us:_,vs:v,at:(e,t,n)=>{let r=.5*(1-.55*t*t),i=Math.PI+e*r,a=H(1.548,1.32,t)-(1-Math.abs(e))*.02*t,o=u(i,a)+.004+.022*Math.sin(Math.PI*Math.min(1,t*1.1))*Math.sqrt(Math.max(0,1-e*e)),[s,c]=mg(i,1,1,2);return n.set(s*o,a,c*o+d(a))},paint:(e,t)=>t<.14?{c:q(a,.6),kind:L.linen}:{c:q(a,.95+.08*Math.cos(e*3)),kind:n},weights:g})}function _8(e,t){let{C:n,m:r}=e,i=new eb(tb(r,.009)),a=a8(e,1.05,.02,.34,{folds:12,amp:.07,fit:.93}),o=(e,t)=>{let n=Math.abs(Math.atan2(Math.sin(e),Math.cos(e)));return n<.62?t>1.465:n>Math.PI-.55?t>1.515:t>1.538};Q(e,i,1.545,1,{n:80,step:.03,colSeams:[-.62,.62],paint:(e,r)=>o(e,r)?{c:n.linen,kind:L.linen}:{c:n.tunic,kind:t},lining:q(n.tunic,.6)}),Q(e,a,1.05,.03,{n:96,step:.06,skirt:!0,paint:()=>({c:n.tunic,kind:t}),lining:q(n.legs,.9),bands:[{y0:.03,y1:.045,paint:{c:n.accent,kind:t}},{y0:.045,y1:.14,paint:i8(n.trim),repeat:16},{y0:.14,y1:.152,paint:{c:n.accent,kind:t}}]}),ax(e,i,o,1.545,1.3,i8(n.trim)),tx(e,i,1.549);for(let r of[1,-1])db(e,r,{type:`fitted`,c:n.tunic,kind:t,cuff:n.trim,cuffKind:L.embroidery});pb(e,i,1.02,{h:.02,c:e.noble?n.gold:n.accent,kind:e.noble?L.embroidery:L.leather,buckle:`round`,pouch:!1,hang:.34,lift:.004}),e.noble&&gb(e,i,`gem`),o5(e)}function ex(e,t){let{C:n,m:r}=e,i=t?L.velvet:L.wool,a=new eb(tb(r,.007));if(!t){let t=new eb([{y:.94,rx:.168*r.w,zf:.124*r.w,zb:.124*r.w,e:2},{y:1.02,rx:.143*r.w,zf:.111*r.w,zb:.111*r.w,e:2},{y:1.17,rx:.156*r.w,zf:.122*r.w,zb:.122*r.w,e:2},{y:1.32,rx:.178*r.w,zf:.142*r.w,zb:.142*r.w,e:2},{y:1.43,rx:.209*r.w,zf:.115*r.w,zb:.115*r.w,e:2},{y:1.48,rx:.184*r.w,zf:.098*r.w,zb:.098*r.w,e:2},{y:1.525,rx:.092*r.w,zf:.074*r.w,zb:.074*r.w,e:2},{y:1.555,rx:.059*r.w,zf:.059*r.w,zb:.059*r.w,e:2}]);R(e.B.garment,{us:z(-.18,.18,8),vs:z(1.555,.94,40),at:(e,n,r)=>t.at(e,n,0,r),paint:()=>({c:n.accent,kind:L.linen}),weights:e=>X(e,r),uv:(e,t)=>[e*2,t*4]})}let o=t?.11:.52,s=t?.095:.21,c=e=>Math.max(o-e.y,e.y-1.535,(s-Math.abs(Math.atan2(e.x,e.z)))*Math.hypot(e.x,e.z));ng(e.B.garment,t?u6:c6,t?d6:l6,e=>(e.x*=r.w,e.z*=r.w,e),e=>{let t=c(e)>=0;return{c:t?n.trim:n.tunic,kind:t?L.embroidery:i,c2:n.accent}},e=>X(e,r,{skirt:e.y<.95}),c,e=>{let t=Math.atan2(e.x,e.z);return Math.abs(t)<s&&e.y>o&&e.y<1.535?[e.y*7,(t/s+1)/2]:[t/(Math.PI*2)*14,e.y<o?Math.min(1,Math.max(0,(e.y-o+.06)/.06)):.5]});for(let r of[1,-1])db(e,r,{type:t?`bell`:`fitted`,c:n.tunic,kind:i,cuff:n.trim,cuffKind:L.embroidery,c2:n.accent});pb(e,new eb([{y:.97,rx:.158*r.w,zf:.125*r.w,zb:.125*r.w,e:2},{y:1.065,rx:.155*r.w,zf:.122*r.w,zb:.122*r.w,e:2}]),1.015,{h:t?.03:.038,c:t?n.trim:q(n.legs,.55),kind:t?L.embroidery:L.leather,buckle:t?`plaques`:`frame`,pouch:!t,lift:.005}),tx(e,a,1.548);let l=t8(t?u6:c6),u=(e,t)=>l(e,t)*r.w;t&&gb(e,new eb(tb(r,.026)),`gem`,void 0,u),o5(e,u)}function tx(e,t,n){nx(e,t,n,{c:e.C.linen,kind:L.linen})}function nx(e,t,n,r,i){let a=n-.004,o=n+.02,s=[a,...z(a,o,6).slice(1),o-.016];R(e.B.garment,{us:[...B(48,-Math.PI),Math.PI],vs:s.map((e,t)=>t),flip:!0,at:(n,r,i)=>{let c=Math.round(r),l=c===s.length-1,u=l?o-.016:s[c];t.at(n,a,c===0?.0015:.0035,nb);let d=Math.hypot(nb.x,nb.z),f=l?1:V(a,a+.016,u),p=H(d,c2(e.head.s,u)+.0028+(u-a)*.04,f)-(l?.003:0)+Math.sin(f*Math.PI)*.002;return i.set(Math.sin(n)*p,u,H(Math.cos(n)*p,Math.cos(n)*p*1.02+l2(u),f))},paint:e=>i&&Math.abs(Math.atan2(Math.sin(e),Math.cos(e)))<i.halfAngle?i.paint:r,weights:e=>rx(e,a,o),uv:(e,t)=>[(e+Math.PI)/(Math.PI*2)*10,Math.min(1,Math.round(t)/(s.length-2))]})}function rx(e,t,n){let r=H(V(1.52,1.6,e.y),1,V(t+.004,n,e.y));return[Y.spine,1-r,Y.neck,r]}function ix(e,t,n){return r=>{let i=Math.abs(Math.atan2(Math.sin(r),Math.cos(r)));return n-e*Math.max(0,Math.cos(Math.min(i,Math.PI/2)))**1.4*(1-V(t-.1,t+.5,i))-.02*V(Math.PI*.62,Math.PI*.85,i)}}function ax(e,t,n,r,i,a){let o=[];for(let e=0;e<=64;e++){let a=-Math.PI+e/64*Math.PI*2,s=i,c=r;for(let e=0;e<14;e++){let e=(s+c)/2;n(a,e)?c=e:s=e}o.push(t.at(a,(s+c)/2,.003,new j))}o[o.length-1]=o[0].clone();let s=new U(o,128);W(e.B.garment,s,{radius:()=>[.005,.005],paint:()=>a,weights:t=>X(t,e.m,{belly:!1}),seg:6,steps:96,uv:(e,t)=>[e*18,t/(Math.PI*2)]})}function ox(e,t){let{C:n,m:r}=e,i=new eb(tb(r,.012)),a=a8(e,1,.5,.25,{folds:9,amp:.06,fit:.93});Q(e,i,1.55,.93,{n:48,step:.03,paint:()=>({c:n.tunic,kind:t}),lining:q(n.tunic,.55)}),Q(e,a,1,.5,{n:96,step:.05,skirt:!0,paint:()=>({c:n.tunic,kind:t}),lining:q(n.tunic,.55),bands:[{y0:.5,y1:.585,paint:i8(n.trim),repeat:14}]}),tx(e,i,1.554),lb(e,i,{y0:1.5,y1:1.538,lift:.004,paint:i8(n.trim),n:40,uvRepeat:6,weights:e=>X(e,r,{belly:!1})}),cb(e,i,{theta0:0,halfW:.009,y0:1.42,y1:1.52,lift:.002,paint:{c:n.linen,kind:L.linen},step:.03}),mb(e,i,1.43,1.51,.012,n.leather,.003,!1);for(let r of[1,-1])db(e,r,{type:`fitted`,c:n.tunic,kind:t,cuff:n.trim,cuffKind:L.embroidery});pb(e,i,.985,{h:.034,c:n.leather,kind:L.leather,buckle:`frame`,pouch:!0,hang:.16}),o5(e)}function sx(e){let{C:t,m:n}=e,r=L.linen,i=new eb(tb(n,.018,.012)),a=a8(e,1,.53,.26,{folds:11,amp:.075,fit:.95,hipsEase:.01}),o=e=>.3*V(1.4,1.54,e),s=(e,t)=>Math.abs(e)<o(t)+.001&&t>1.4;Q(e,i,1.55,.982,{n:48,step:.03,opening:{from:1.41,half:o,paint:{c:q(t.skin,.95),kind:r}},paint:()=>({c:t.tunic,kind:r}),lining:q(t.tunic,.6)}),Q(e,a,1,.53,{n:96,step:.05,skirt:!0,paint:()=>({c:t.tunic,kind:r}),lining:q(t.tunic,.6)}),mb(e,i,1.42,1.5,.014,t.trim,.003,!1),ax(e,i,(e,t)=>s(e,t)||t>1.545,1.556,1.38,{c:q(t.tunic,.85),kind:r}),nx(e,i,1.554,{c:q(t.tunic,.85),kind:r},{halfAngle:.3,paint:{c:q(t.skin,.95),kind:r}});for(let n of[1,-1])db(e,n,{type:`rolled`,c:t.tunic,kind:r,cuff:null});r4(e.B,n,t,1.13),pb(e,i,.99,{h:.02,c:t.trim,kind:L.straw,buckle:`knot`,pouch:!1,hang:.2,lift:.006}),o5(e)}let cx=K(`#ebe4d3`);function lx(e){let{C:t,m:n}=e,r=L.linen,i=cx,a=o8(e,.13,.25,.03,{folds:12,amp:.07}),o=e=>.12*V(1.43,1.54,e),s=(e,t)=>Math.abs(e)<o(t)+.001&&t>1.44;Q(e,a,1.55,.15,{n:96,step:.045,skirt:!0,opening:{from:1.44,half:o,paint:{c:q(t.skin,.95),kind:r}},paint:()=>({c:i,kind:r}),lining:q(i,.75)}),mb(e,a,1.45,1.52,.01,q(i,.8),.0025,!1),ax(e,a,(e,t)=>s(e,t)||t>1.545,1.556,1.42,{c:q(i,.92),kind:r}),nx(e,a,1.554,{c:q(i,.92),kind:r},{halfAngle:.12,paint:{c:q(t.skin,.95),kind:r}});for(let t of[1,-1])db(e,t,{type:`fitted`,c:i,kind:r,cuff:null})}function ux(e){let{C:t,m:n}=e,r=L.linen,i=cx,a=o8(e,.55,.2,.022,{folds:9,amp:.05,waisted:!0}),o=e=>.42*V(1.46,1.55,e),s=(e,t)=>Math.abs(e)<o(t)+.001&&t>1.47;Q(e,a,1.55,.55,{n:96,step:.045,skirt:!0,opening:{from:1.47,half:o,paint:{c:q(t.skin,.95),kind:r}},paint:()=>({c:i,kind:r}),lining:q(i,.75)}),ax(e,a,(e,t)=>s(e,t)||t>1.545,1.556,1.46,{c:q(i,.9),kind:r}),nx(e,a,1.554,{c:q(i,.9),kind:r},{halfAngle:.42,paint:{c:q(t.skin,.95),kind:r}});for(let t of[1,-1])db(e,t,{type:`rolled`,c:i,kind:r,cuff:null});r4(e.B,n,t,1.13),pb(e,a,1,{h:.01,c:q(i,.82),kind:r,buckle:`knot`,pouch:!1,hang:.12,lift:.004})}function dx(e,t){let{C:n,m:r}=e,i=new eb(tb(r,.016,.004)),a=a8(e,1,.76,.22,{folds:12,amp:.05,fit:.97});Q(e,i,1.555,.93,{n:48,step:.03,paint:()=>({c:n.tunic,kind:t}),lining:q(n.tunic,.6)}),Q(e,a,1,.76,{n:96,step:.05,skirt:!0,seams:[.785],paint:(e,r)=>r<.785?{c:n.trim,kind:t}:{c:n.tunic,kind:t},lining:q(n.tunic,.5)}),r8(e,i,1.535,1.6,{c:n.tunic,kind:t},e.fine?i8(n.trim):{c:n.trim,kind:t}),cb(e,i,{theta0:0,halfW:.016,y0:.95,y1:1.54,lift:.006,paint:e.fine?i8(n.trim):{c:n.trim,kind:t},step:.04}),hb(e,i,1.02,1.5,7,.007);for(let r of[1,-1])db(e,r,{type:`slashed`,c:n.tunic,kind:t,cuff:n.trim,cuffKind:e.fine?L.embroidery:t,c2:n.accent,upper:n.tunic});pb(e,i,.99,{h:.03,c:K(`#241812`),kind:L.leather,buckle:`frame`,pouch:!0,hang:.1}),e.noble&&gb(e,i,`chain`),o5(e)}function fx(e,t){let{C:n,m:r}=e,i=new eb(tb(r,.016,.006)),a=a8(e,1.04,.022,.3,{folds:12,amp:.06,fit:.95,hipsEase:.006});Q(e,i,1.55,.95,{n:48,step:.03,paint:()=>({c:n.tunic,kind:t}),lining:q(n.tunic,.6)}),Q(e,a,1.04,.05,{n:96,step:.06,skirt:!0,paint:()=>({c:n.tunic,kind:t}),lining:q(n.legs,.8),bands:[{y0:.05,y1:.13,paint:i8(n.trim),repeat:14}]}),nx(e,i,1.554,{c:n.tunic,kind:t});for(let r of[-1,1])cb(e,i,{theta0:r*.3,halfW:.028,y0:1.08,y1:1.54,lift:.004,paint:{c:n.accent,kind:t},step:.05});for(let i of[-1,1])cb(e,a,{theta0:i*.22,halfW:.03,y0:.4,y1:1.02,lift:.006,paint:{c:n.accent,kind:t},step:.08,weights:e=>X(e,r,{skirt:!0})});for(let r of[1,-1])db(e,r,{type:`wide`,c:n.tunic,kind:t,cuff:null,c2:n.legs});pb(e,i,1.03,{h:.05,c:n.accent,kind:t,buckle:`knot`,pouch:!1,hang:.34,lift:.006}),o5(e)}function px(e,t){let{C:n,m:r}=e,i=new eb(tb(r,.009)),a=a8(e,1.07,.018,.36,{folds:12,amp:.075,fit:.93}),o=ix(.1,.9,1.54),s=(e,t)=>Math.abs(e)<.07&&t>1.1&&t<1.46;Q(e,i,1.545,1.03,{n:80,step:.03,colSeams:[-.07,.07],scoop:{edge:o,paint:{c:n.linen,kind:L.linen}},paint:(e,r)=>s(e,r)?{c:n.linen,kind:L.linen}:{c:n.tunic,kind:t},lining:q(n.tunic,.6)}),Q(e,a,1.07,.03,{n:96,step:.06,skirt:!0,paint:()=>({c:n.tunic,kind:t}),lining:q(n.legs,.9),bands:[{y0:.03,y1:.13,paint:i8(n.trim),repeat:16}]}),ax(e,i,(e,t)=>t>o(e),1.545,1.3,i8(n.trim)),tx(e,i,1.549),mb(e,i,1.12,1.44,.013,n.trim,.002,!0);for(let r of[1,-1])db(e,r,{type:`fitted`,c:n.tunic,kind:t,cuff:n.trim,cuffKind:L.embroidery});pb(e,i,1.06,{h:.026,c:n.accent,kind:L.leather,buckle:`frame`,pouch:!0,hang:.4}),o5(e)}function mx(e){let{C:t,m:n}=e,r=L.wool,i=new eb(tb(n,.006));Q(e,i,1.54,1.06,{n:48,step:.03,paint:()=>({c:t.linen,kind:L.linen}),lining:q(t.linen,.7)}),tx(e,i,1.544);let a=J(t.tunic,K(`#1c1410`),.45),o=new eb(tb(n,.016)),s=e=>{let t=Math.abs(Math.atan2(Math.sin(e),Math.cos(e)));return t<.9?1.33+t*.02:H(1.35,1.43,V(.9,1.6,t))},c=z(.16,Math.PI*2-.16,36),l=[...c.map(e=>({u:e,inner:!1})),...[...c].reverse().map(e=>({u:e,inner:!0}))];R(e.B.garment,{us:l.map((e,t)=>t),vs:z(0,1,9),wrapU:!0,flip:!0,at:(e,t,n)=>{let r=l[Math.round(e)],i=H(1.03,s(r.u),t);return o.at(r.u,i,r.inner?-.004:0,n)},paint:e=>l[Math.round(e)].inner?{c:q(a,.6),kind:L.linen}:{c:a,kind:L.leather},weights:e=>X(e,n)});for(let t of[-1,1]){let r=[o.at(t*.5,1.33,0,new j),i.at(t*.62,1.42,.006,new j),i.at(t*.9,1.5,.006,new j),i.at(t*2.2,1.5,.006,new j),i.at(t*2.5,1.41,.006,new j),o.at(t*2.6,1.37,0,new j)];W(e.B.garment,new U(r,24,new j(0,0,1)),{radius:()=>[.0028,.013],paint:()=>({c:a,kind:L.leather}),weights:e=>X(e,n,{belly:!1}),seg:8,steps:14})}mb(e,o,1.06,1.32,.02,t.trim,.002,!0),Q(e,a8(e,1.07,.025,.35,{folds:13,amp:.08,fit:.97,hipsEase:.012}),1.07,.06,{n:96,step:.06,skirt:!0,seams:[.1],paint:(e,n)=>n<.1?{c:q(t.tunic,.8),kind:r}:{c:t.tunic,kind:r},lining:q(t.tunic,.55)});let u=a8(e,1.07,.25,.37,{folds:7,amp:.035,fit:.97,hipsEase:.03}),d=z(-1.05,1.05,20),f=[...d.map(e=>({u:e,inner:!1})),...[...d].reverse().map(e=>({u:e,inner:!0}))];R(e.B.garment,{us:f.map((e,t)=>t),vs:rb(1.05,.25,.06).reverse(),wrapU:!0,at:(e,t,n)=>{let r=f[Math.round(e)];return u.at(r.u,t,r.inner?.004:.01,n)},paint:e=>({c:f[Math.round(e)].inner?q(t.accent,.7):t.accent,kind:L.linen}),weights:e=>X(e,n,{skirt:!0})}),lb(e,u,{y0:1.035,y1:1.07,lift:.012,paint:{c:q(t.accent,.92),kind:L.linen},n:40,weights:e=>X(e,n)});for(let r of[-1,1]){let i=u.at(Math.PI,1.05,.02,new j),a=[i,new j(i.x+r*.03,i.y-.08,i.z-.02),new j(i.x+r*.02,i.y-.2,i.z-.03)];W(e.B.garment,new U(a,12),{radius:()=>[.003,.012],paint:()=>({c:t.accent,kind:L.linen}),weights:e=>X(e,n,{skirt:!0}),seg:6,steps:8})}for(let n of[1,-1])db(e,n,{type:`puff`,c:t.linen,kind:L.linen,cuff:null});r4(e.B,n,t,1.15),pb(e,o,1.03,{h:.022,c:t.leather,kind:L.leather,buckle:`frame`,pouch:!0,lift:.004}),o5(e)}function hx(e){let{C:t,m:n}=e,r=L.wool,i=new eb(tb(n,.014,.008)),a=a8(e,1,.5,.25,{folds:9,amp:.055,fit:.94});Q(e,i,1.56,.93,{n:48,step:.03,paint:()=>({c:t.tunic,kind:r}),lining:q(t.tunic,.6)}),Q(e,a,1,.5,{n:96,step:.05,skirt:!0,paint:()=>({c:t.tunic,kind:r}),lining:q(t.tunic,.55)}),tx(e,i,1.564),mb(e,i,1.44,1.52,.012,t.trim,.003,!1);for(let n of[1,-1])db(e,n,{type:`rolled`,c:t.linen,kind:L.linen,cuff:null});r4(e.B,n,t,1.13);let o=a8(e,1.02,.54,.29,{folds:5,amp:.022,fit:.96,hipsEase:.03}),s=z(-.8,.8,16),c=[...s.map(e=>({u:e,inner:!1})),...[...s].reverse().map(e=>({u:e,inner:!0}))];R(e.B.garment,{us:c.map((e,t)=>t),vs:rb(1.02,.54,.06).reverse(),wrapU:!0,at:(e,t,n)=>{let r=c[Math.round(e)];return o.at(r.u,t,r.inner?.004:.01,n)},paint:e=>({c:c[Math.round(e)].inner?q(t.accent,.86):t.accent,kind:t.accent.r<.25?L.leather:L.linen}),weights:e=>X(e,n,{skirt:!0})});let l=new eb(tb(n,.03,.008)),u=z(-.62,.62,10),d=[...u.map(e=>({u:e,inner:!1})),...[...u].reverse().map(e=>({u:e,inner:!0}))];R(e.B.garment,{us:d.map((e,t)=>t),vs:[1.36,1.28,1.18,1.08,1],wrapU:!0,at:(e,t,n)=>{let r=d[Math.round(e)];return l.at(r.u*(1-(t-1)*.8),t,r.inner?-.004:0,n)},paint:e=>({c:d[Math.round(e)].inner?q(t.accent,.7):t.accent,kind:t.accent.r<.25?L.leather:L.linen}),weights:e=>X(e,n)});let f=[l.at(-.3,1.36,.002,new j),l.at(-.55,1.5,.004,new j),l.at(Math.PI,1.535,.004,new j),l.at(.55,1.5,.004,new j),l.at(.3,1.36,.002,new j)];W(e.B.garment,new U(f,28),{radius:()=>[.003,.009],paint:()=>({c:q(t.accent,.85),kind:L.linen}),weights:e=>X(e,n,{belly:!1}),seg:6,steps:20}),lb(e,o,{y0:.985,y1:1.015,lift:.012,paint:{c:q(t.accent,.9),kind:L.linen},n:32,weights:e=>X(e,n)}),pb(e,i,1.03,{h:.024,c:t.leather,kind:L.leather,buckle:`frame`,pouch:!0,hang:.08,lift:.02}),o5(e)}function gx(e,t){let{C:n,m:r}=e,i=new eb(tb(r,.009)),a=a8(e,.9,.02,.39,{folds:13,amp:.07,fit:.9,train:.05}),o=ix(.07,1.1,1.54);Q(e,i,1.545,.86,{n:80,step:.03,scoop:{edge:o,paint:{c:n.linen,kind:L.linen}},paint:()=>({c:n.tunic,kind:t}),lining:q(n.tunic,.6)}),Q(e,a,.9,.02,{n:96,step:.06,skirt:!0,paint:()=>({c:n.tunic,kind:t}),lining:q(n.legs,.9),bands:[{y0:.02,y1:.12,paint:i8(n.trim),repeat:16}]}),ax(e,i,(e,t)=>t>o(e),1.545,1.35,i8(n.trim)),tx(e,i,1.549),hb(e,i,.94,1.44,10,.003);for(let r of[1,-1])db(e,r,{type:`fitted`,c:n.tunic,kind:t,cuff:n.trim,cuffKind:L.embroidery}),fb(e,r,{c:n.trim,kind:t},{c:q(n.trim,.72),kind:t});pb(e,i,.9,{h:.04,c:q(n.accent,.8),kind:L.leather,buckle:`plaques`,pouch:!0,lift:.004}),gb(e,i,`gem`),o5(e)}function _x(e){let{C:t,m:n}=e,r=L.velvet,i=new eb(tb(n,.01)),a=a8(e,1.1,0,.43,{folds:14,amp:.085,fit:1,train:.12,hipsEase:.01});a.flatFront=!0,Q(e,i,1.535,1.06,{n:48,step:.03,paint:()=>({c:t.tunic,kind:r}),lining:q(t.tunic,.6)}),Q(e,a,1.1,0,{n:96,step:.06,skirt:!0,paint:()=>({c:t.tunic,kind:r}),lining:t.accent,bands:[{y0:0,y1:.11,paint:i8(t.trim),repeat:16}]}),r8(e,i,1.525,1.605,{c:t.tunic,kind:r},i8(t.trim)),cb(e,i,{theta0:0,halfW:.026,y0:1.08,y1:1.53,lift:.007,paint:i8(t.trim),step:.03}),cb(e,a,{theta0:0,halfW:e=>H(.05,.03,e/1.1),y0:.08,y1:1.1,lift:.005,paint:i8(t.trim),step:.06,weights:e=>X(e,n,{skirt:!0})});for(let r of[-1,1]){let a=[];for(let e=0;e<=6;e++){let t=H(1.12,1.34,e/6);a.push(i.at(r*(Math.PI/2+(e%2?.07:-.07)),t,.005,new j))}W(e.B.garment,new U(a,30),{radius:()=>[.002,.002],paint:()=>({c:t.trim,kind:L.linen}),weights:e=>X(e,n),seg:5,steps:24})}for(let n of[1,-1])db(e,n,{type:`slashed`,c:t.tunic,kind:r,cuff:t.trim,cuffKind:L.embroidery,c2:J(t.accent,K(`#f1e3bf`),.5),upper:t.tunic});pb(e,i,1.1,{h:.048,c:q(t.trim,.85),kind:L.embroidery,buckle:`round`,pouch:!1,lift:.006}),gb(e,i,`gem`),o5(e)}function e5(e,t,n,r,i=0){let{C:a,m:o}=e,s=new eb(tb(o,r,.01).filter(e=>e.y>.9).concat([{y:.87,rx:.2*o.w+.03+i,zf:.16*o.w+.03+i,zb:.16*o.w+.03+i},{y:.7,rx:.25*o.w+i,zf:.2*o.w+i,zb:.2*o.w+i},{y:.42,rx:.27*o.w+i,zf:.22*o.w+i,zb:.22*o.w+i}]),{n:6,amp:new pg([[.4,.035],[.8,.01],[.95,0]]),phase:0}),c=(r,i,c)=>{let l=[...z(-1,1,25),-.9001,-.8999,.8999,.9001].sort((e,t)=>e-t),u=[...rb(1.52,t,.035).filter(e=>e===t||Math.abs(e-t-.04)>.012),t+.037,t+.043].sort((e,t)=>t-e),d=[...l.map(e=>({u:e,inner:!1})),...[...l].reverse().map(e=>({u:e,inner:!0}))];R(e.B.garment,{us:d.map((e,t)=>t),vs:u,wrapU:!0,at:(e,t,n)=>{let a=d[Math.round(e)],o=t>1.36?H(i,.42,V(1.36,1.52,t)):i;return s.at(r+a.u*o,t,a.inner?-.007:0,n)},paint:(e,r)=>{let i=d[Math.round(e)];return i.inner?{c:q(a.tunic,.55),kind:L.linen}:r<t+.04||Math.abs(i.u)>.9?i8(a.trim):{c:a.tunic,kind:n}},weights:e=>X(e,o,{skirt:e.y<.9})}),c&&R(e.B.garment,{us:z(-1,1,20),vs:z(1.08,1.4,14),flip:!0,at:(e,t,n)=>s.at(r+e*.62,t,.0025,n),paint:()=>({c:a.tunic,kind:L.charge,c2:a.accent}),weights:e=>X(e,o),uv:(e,t)=>[(e+1)/2,(t-1.08)/.32]})};return c(0,1.05,!0),c(Math.PI,1.05,!1),s}function t5(e){let{C:t,m:n}=e,r=L.velvet,i=q(t.legs,.9),a=new eb(tb(n,.012,.006));Q(e,a,1.56,.93,{n:48,step:.03,paint:()=>({c:i,kind:L.wool}),lining:q(i,.6)}),Q(e,a8(e,1,.62,.21,{folds:10,amp:.03,fit:.95}),1,.62,{n:36,step:.06,skirt:!0,paint:()=>({c:i,kind:L.wool}),lining:q(i,.6)}),r8(e,a,1.535,1.595,{c:i,kind:L.wool},i8(t.trim));for(let n of[1,-1])db(e,n,{type:`slashed`,c:i,kind:L.wool,cuff:t.trim,cuffKind:L.embroidery,c2:J(t.trim,K(`#f1e3bf`),.4),upper:i});let o=e5(e,.44,r,.026);pb(e,o,1,{h:.036,c:K(`#161110`),kind:L.leather,buckle:`round`,pouch:!0,scabbard:!0,lift:.003}),gb(e,o,`chain`,a),o5(e)}let n5=K(`#8e9399`);function r5(e){let{C:t,m:n}=e,r=K(`#cdbf9c`);Q(e,a8(e,1,.44,.24,{folds:8,amp:.02,fit:.95}),1,.44,{n:36,step:.06,skirt:!0,paint:(e,t)=>({c:q(r,.92+.08*Math.sin(t*90)),kind:L.linen}),lining:q(r,.6)}),Q(e,new eb(tb(n,.016,.008)),1.57,.93,{n:48,step:.03,paint:()=>({c:n5,kind:L.mail}),lining:q(n5,.4)}),Q(e,a8(e,1,.5,.25,{folds:6,amp:.012,fit:.95,hipsEase:.004}),1,.5,{n:36,step:.05,skirt:!0,paint:()=>({c:n5,kind:L.mail}),lining:q(n5,.4)});for(let n of[1,-1])db(e,n,{type:`fitted`,c:n5,kind:L.mail,cuff:q(t.leather,.9),cuffKind:L.leather});pb(e,e5(e,.56,L.wool,.034,.012),1,{h:.04,c:K(`#1d1512`),kind:L.leather,buckle:`round`,pouch:!1,scabbard:!0,lift:.004}),o5(e)}function i5(e){let{C:t,m:n}=e,r=q(t.linen,.97),i=new eb(tb(n,.02,.012));Q(e,i,1.55,.93,{n:48,step:.03,opening:{from:1.37,half:e=>.34*V(1.36,1.54,e),paint:{c:q(t.skin,.95),kind:L.linen}},paint:()=>({c:r,kind:L.linen}),lining:q(r,.6)}),mb(e,i,1.38,1.48,.02,q(t.leather,.8),.003,!1),nx(e,i,1.554,{c:q(r,.9),kind:L.linen}),Q(e,a8(e,1,.5,.27,{folds:12,amp:.05,fit:.97,hipsEase:.012}),1,.5,{n:96,step:.05,skirt:!0,paint:()=>({c:t.tunic,kind:L.wool}),lining:q(t.tunic,.55),bands:[{y0:.5,y1:.53,paint:{c:q(t.tunic,.8),kind:L.wool}}]});for(let t of[1,-1])db(e,t,{type:`rolled`,c:r,kind:L.linen,cuff:null});r4(e.B,n,t,1.13),lb(e,i,{y0:.915,y1:1.06,lift:.012,paint:{c:t.accent,kind:L.wool},n:36,bulge:.006}),pb(e,i,1,{h:.03,c:q(t.accent,.85),kind:L.wool,buckle:`knot`,pouch:!1,hang:.3,lift:.02}),o5(e)}function a5(e){let{C:t,m:n}=e,r=L.wool,i=new eb(tb(n,.016,.006)),a=a8(e,1.04,.02,.32,{folds:13,amp:.065,fit:.95,hipsEase:.006});Q(e,i,1.55,.95,{n:48,step:.03,paint:()=>({c:t.tunic,kind:r}),lining:q(t.tunic,.6)}),Q(e,a,1.04,.04,{n:96,step:.06,skirt:!0,paint:()=>({c:t.tunic,kind:r}),lining:q(t.accent,.8),bands:[{y0:.04,y1:.1,paint:i8(t.trim),repeat:14}]}),nx(e,i,1.554,{c:q(t.tunic,.85),kind:r});for(let n of[-1,1])cb(e,i,{theta0:n*.1,halfW:.022,y0:1.04,y1:1.54,lift:.004,paint:i8(t.trim),step:.05});for(let r of[-1,1])cb(e,a,{theta0:r*.08,halfW:.024,y0:.06,y1:1.02,lift:.006,paint:i8(t.trim),step:.06,weights:e=>X(e,n,{skirt:!0})});lb(e,i,{y0:1.52,y1:1.55,lift:.004,paint:i8(t.trim),n:32,weights:e=>X(e,n,{belly:!1})});for(let n of[1,-1])db(e,n,{type:`bell`,c:t.tunic,kind:r,cuff:t.trim,cuffKind:L.embroidery,c2:t.accent});pb(e,i,1.02,{h:.018,c:J(t.linen,t.trim,.4),kind:L.straw,buckle:`knot`,pouch:!0,hang:.4,lift:.006}),o5(e)}function o5(e,t){if(!e.look.cloak)return;let n=e.noble||e.look.outfit===`surcoat`||e.look.outfit===`gown`,r=t8(e.B.garment.pos,-1/0,!1);n8(e,K(e.look.cloak),e.C.accent,n?`ermine`:`none`,n?L.velvet:L.wool,(e,n)=>Math.max(r(e,n)*(n>=1.3?1:V(1.7,2.3,Math.abs(e))),t?t(e,n):0))}function s5(e){switch(e){case`hood`:case`mail_coif`:case`kettle_hat`:case`nasal_helm`:return`hood`;case`veil`:case`wimple`:return`veil`;case`coif`:case`head_scarf`:return`coif`;case`straw_hat`:case`felt_cap`:case`pointed_hat`:return`hat`;case`circlet`:case`crown`:case`flower_wreath`:return`band`;default:return`none`}}let $=()=>[Y.head,1];function c5(e){let{look:t,C:n,head:r}=e,i=t.headwear;if(i===`none`)return;let a=e.crown*(i===`circlet`||i===`crown`||i===`flower_wreath`?2.2:1.15),o=new j,s=e=>{let t=[];for(let n=0;n<24;n++){let i=n/24*Math.PI*2-Math.PI;r.shell(i,r.phiAt(i,e),a+.004,o),t.push(o.clone())}return t},c=(e,t,n,i)=>(r.shell(e,t,n,i),Z(i.x,i.y,i.z,i)),l=[`bun`,`half_up`,`ponytail`,`braid`,`twin_braids`].includes(t.hairStyle),u=e.B.hair.pos,d=/* @__PURE__ */ new Map,f=e=>{let t=e*.002,n=d.get(e);if(n)return n;r.shell(0,r.phiAt(0,t),0,o);let i=o.z;r.shell(Math.PI,r.phiAt(Math.PI,t),0,o);let a=(i+o.z)/2,s=Array(72).fill(null);for(let e=0;e<u.length;e+=3){if(Math.abs(u[e+1]-1.568-t)>.006)continue;let n=u[e],r=u[e+2]-a,i=(Math.round(Math.atan2(n,r)/(Math.PI*2)*72)%72+72)%72,o=Math.hypot(n,r);(s[i]===null||o>s[i])&&(s[i]=o)}let c=s.map((e,t)=>Math.max(...[-1,0,1].map(e=>s[(t+e+72)%72]??0))),l=c.map((e,t)=>[-3,-2,-1,0,1,2,3].reduce((e,n)=>e+c[(t+n+72)%72],0)/7);return d.set(e,n={zc:a,r:l}),n},p=(e,n,i,a)=>{r.shell(e,r.phiAt(e,n),0,a);let o=n/.002,s=Math.floor(o),c=o-s,u=f(s),d=f(s+1),p=H(u.zc,d.zc,c),m=a.x,h=a.z-p,g=Math.hypot(m,h),_=(Math.atan2(m,h)/(Math.PI*2)*72+72)%72,v=Math.floor(_),y=_-v,b=e=>H(e[v%72],e[(v+1)%72],y),x=H(b(u.r),b(d.r),c),S=t.hairStyle===`curly`?.004:0,C=Math.max(g,l?Math.min(x,g+.026):x-S)+i;return Z(m/g*C,a.y,p+h/g*C,a)};if(i===`circlet`||i===`crown`){let r=i===`crown`?.03:.009,a=t.hairStyle===`bun`||t.hairStyle===`half_up`,s=e=>i===`crown`?.2-Math.cos(e)*.012:.19-(1-Math.cos(e))*(a?.028:.012);R(e.B.metal,{us:B(40,-Math.PI),vs:[0,.2,.8,1],wrapU:!0,flip:!0,at:(e,t,n)=>{let a=s(e)+t*r;return p(e,a,.0035+(t>.1&&t<.9?.002:0)+t*(i===`crown`?.008:0),n)},paint:()=>({c:n.gold}),weights:$});let c=i===`crown`?8:1;for(let t=0;t<c;t++){let a=t/c*Math.PI*2;p(a,s(a)+r*.5,.007+(i===`crown`?.004:0),o),o.y-=av;let l=[K(`#a0182a`),K(`#1c4aa0`),K(`#1f8a52`)][t%3];if(i===`circlet`){let t=Z(o.x,o.y,o.z);G(e.B.metal,t.clone().add(new j(0,0,-.002)),[.0085,.0105,.004],()=>({c:n.gold}),$,12,6),G(e.B.metal,t.clone().add(new j(0,0,.0018)),[.0058,.0076,.0034],(e,t)=>({c:J(q(l,.7),K(`#ffd0d8`),Math.max(0,t.y*t.z)*.35)}),$,12,6);let r=t.clone().add(new j(0,-.0112,5e-4));G(e.B.metal,r,[.0018,.0018,.0018],()=>({c:n.gold}),$,6,4),G(e.B.metal,r.clone().add(new j(0,-.0045,4e-4)),[.0027,.0036,.0027],(e,t)=>({c:J(K(`#d8d2c4`),K(`#fffaf0`),Math.max(0,t.y*.5+t.z*.5))}),$,10,6)}else if(G(e.B.metal,Z(o.x,o.y,o.z),[.006,.008,.004],()=>({c:l}),$,10,6,new mn(0,a,0)),i===`crown`){let t=p(a,s(a)+r,.0105,new j),i=t.clone().add(new j(Math.sin(a)*.006,.034,Math.cos(a)*.006));W(e.B.metal,new U([t,t.clone().lerp(i,.5),i],8,new j(Math.sin(a),0,Math.cos(a))),{radius:e=>[.003,.011*(1-e*.85)],paint:()=>({c:n.gold}),weights:$,seg:6,steps:6}),G(e.B.metal,i,[.005,.005,.005],()=>({c:K(`#f5e7b5`)}),$,8,6)}}return}if(i===`flower_wreath`){let t=e=>.208-Math.cos(e)*.011,r=(e,n,r)=>p(e,t(e)+n,r-.001,new j),i=K(`#4a5a2a`);for(let t of[0,1]){let n=[];for(let e=0;e<=48;e++){let i=-Math.PI+e/48*Math.PI*2;n.push(r(i,Math.sin(i*9+t*Math.PI)*.0022,.0022+Math.cos(i*9+t*Math.PI)*.0012))}W(e.B.garment,new U(n,96),{radius:()=>[.0016,.0016],paint:e=>({c:q(i,.85+.2*Math.sin(e*60)),kind:L.linen}),weights:$,seg:5,steps:96})}let a=K(`#3f6a2c`),o=K(`#6e8f3a`);for(let t=0;t<40;t++){let n=-Math.PI+(t+.5)/40*Math.PI*2,i=t%2?1:-1,s=J(a,o,t*7%5/5);G(e.B.garment,r(n,i*.0042,.0034),[.0125,.0056,.0014],(e,t)=>({c:q(s,.75+.35*Math.max(0,t.y*.4+.6)),kind:L.linen}),$,10,5,new mn(0,n,i*.55))}let s=[K(`#b8283a`),K(`#e49aa8`),K(`#f1e6d8`)],c=s[Math.abs(Math.round(n.tunic.r*7+n.tunic.g*11))%3],l=[0,-.62,.62,-1.25,1.25,-1.9,1.9,2.6,-2.6];l.forEach((t,n)=>{let i=n%3==2?s[(s.indexOf(c)+1)%3]:c,a=n===0?1.45:1.25,o=r(t,.001,.0062*a),l=new j(Math.sin(t),0,Math.cos(t)),u=new j(Math.cos(t),0,-Math.sin(t));for(let r=0;r<5;r++){let s=r/5*Math.PI*2+n,c=o.clone().addScaledVector(u,Math.cos(s)*.0042*a).add(new j(0,Math.sin(s)*.0042*a,0)).addScaledVector(l,-.001);G(e.B.garment,c,[.0042*a,.0042*a,.0022*a],(e,t)=>({c:q(i,.78+.3*Math.max(0,t.dot(l))),kind:L.velvet}),$,8,5,new mn(0,t,s))}G(e.B.garment,o.clone().addScaledVector(l,.0016),[.0034*a,.0034*a,.0028*a],(e,t)=>({c:q(i,.62+.25*Math.max(0,t.dot(l))),kind:L.velvet}),$,8,6,new mn(0,t,0))});for(let t=0;t<l.length-1;t++){let n=(l[t]+l[t+1])/2+(t%2?.3:-.3);if(!(Math.abs(n)>2.9))for(let t of[-.004,.004])G(e.B.garment,r(n+t*20,t,.005),[.0022,.0022,.0018],()=>({c:K(`#f6f1e4`),kind:L.velvet}),$,6,4)}return}if(i===`straw_hat`){let t=K(`#d6b56a`),r=s(.215),i=r.reduce((e,t)=>e+Math.hypot(t.x,t.z),0)/r.length;R(e.B.garment,{us:B(28,-Math.PI),vs:[0,.3,.6,.85,1],wrapU:!0,flip:!0,at:(e,t,n)=>{let r=(i+.006)*(t<.85?1-t*.08:Math.sqrt(Math.max(0,1-((t-.85)/.15)**2))*.92),a=.215+(t<.85?t*.085:.072+(t-.85)*.12);return Z(Math.sin(e)*r,a,Math.cos(e)*r*1.08-.006,n)},paint:(e,r)=>r>.05&&r<.25?{c:n.accent,kind:L.linen}:{c:t,kind:L.straw},weights:$}),R(e.B.garment,{us:B(36,-Math.PI),vs:[0,.5,1,1.02,1.04],wrapU:!0,at:(e,t,n)=>{let r=Math.min(1,t),a=H(i+.004,i+.1,r),o=.219-r*r*.03-(t>1?.006:0)+Math.sin(e*3)*.004*r,s=t>1.03?a-.004:a;return Z(Math.sin(e)*s,o,Math.cos(e)*s*1.08-.006,n)},paint:()=>({c:t,kind:L.straw}),weights:$}),R(e.B.garment,{us:B(36,-Math.PI),vs:[0,1],wrapU:!0,flip:!0,at:(e,t,n)=>{let r=H(i+.004,i+.1,t),a=.213-t*t*.03+Math.sin(e*3)*.004*t;return Z(Math.sin(e)*r,a,Math.cos(e)*r*1.08-.006,n)},paint:()=>({c:q(t,.75),kind:L.straw}),weights:$});return}if(i===`felt_cap`){let t=e.fine||e.noble,r=s(.172),i=r.reduce((e,t)=>e+Math.hypot(t.x,t.z),0)/r.length,a=t?n.accent:q(n.accent,.9),o=t?J(n.linen,n.trim,.3):q(n.accent,.8);if(R(e.B.garment,{us:B(32,-Math.PI),vs:z(0,Math.PI*2,8),wrapU:!0,flip:!0,at:(e,t,n)=>{let r=i+.009+Math.cos(t)*.009,a=.183+Math.sin(t)*.011-Math.cos(e)*.008;return Z(Math.sin(e)*r,a,Math.cos(e)*r*1.08-.004,n)},paint:()=>({c:o,kind:t?L.velvet:L.wool}),weights:$}),R(e.B.garment,{us:B(32,-Math.PI),vs:z(0,1,9),wrapU:!0,flip:!0,at:(e,n,r)=>{let a=t?.3:.1,o=n<.7?1+a*Math.sin(n/.7*Math.PI*.5):(1+a)*Math.sqrt(Math.max(0,1-((n-.7)/.3)**2)),s=(i+.006)*o,c=t?1:1.25,l=.184+(n<.7?n*.085*c:.06*c+(n-.7)*.1*c)-Math.cos(e)*.006*(1-n),u=n**1.5*.035;return Z(Math.sin(e)*s-u,l-u*.5,Math.cos(e)*s*1.05-.01,r)},paint:(e,n)=>({c:q(a,.85+n*.2),kind:t?L.velvet:L.wool}),weights:$}),t){let t=[];for(let e=0;e<=24;e++){let n=e/24*Math.PI*2-Math.PI;t.push(Z(Math.sin(n)*(i+.026),.19999999999999998-Math.cos(n)*.008,Math.cos(n)*(i+.026)*1.08-.004))}W(e.B.metal,new U(t,48),{radius:()=>[.0028,.0028],paint:()=>({c:n.gold}),weights:$,seg:6,steps:40});let r=Z(.075,.207,.05);G(e.B.metal,r,[.008,.008,.006],()=>({c:K(`#a0182a`)}),$,10,6);let a=[r,Z(.1,.272,0),Z(.11,.33199999999999996,-.08),Z(.09,.352,-.16)];W(e.B.garment,new U(a,20,new j(1,0,0)),{radius:e=>[.002,.022*Math.sin(Math.min(1,e*1.1)*Math.PI)+.002],paint:e=>({c:J(K(`#f4f0e6`),n.trim,e*.3),kind:L.fur}),weights:$,seg:8,steps:14})}return}let m=K(`#f1ece0`);if(i===`coif`){let t=e=>{let t=Math.abs(e),n=t<.6?.19-t*.02:t<1.5?H(.178,.06,V(.6,1.4,t)):H(.06,.05,V(1.5,3.1,t));return r.phiAt(e,n)};R(e.B.garment,{us:z(-Math.PI,Math.PI,40),vs:z(0,1,12),at:(e,n,r)=>c(e,Math.max(.001,n)*t(e),a+.006+(1-n)*.004+Math.max(0,Math.abs(e)-1.2)*.008,r),paint:(e,t)=>({c:t>.93?q(m,.92):m,kind:L.linen}),weights:$});let n=[];for(let[e,t]of[[1.45,.07],[1.1,.03],[.4,-.005],[0,-.01],[-.4,-.005],[-1.1,.03],[-1.45,.07]])r.shell(e,r.phiAt(e,t),.004,o),n.push(Z(o.x,o.y,o.z));W(e.B.garment,new U(n,32),{radius:()=>[.0035,.0035],paint:()=>({c:m,kind:L.linen}),weights:$,seg:6,steps:24})}else if(i===`hood`)u5(e);else if(i===`head_scarf`){let t=e=>{let t=Math.abs(e),n=t<.7?.205-t*.015:t<1.6?H(.195,.12,V(.7,1.6,t)):H(.12,.085,V(1.6,3.1,t));return r.phiAt(e,n)},i=n.accent;R(e.B.garment,{us:z(-Math.PI,Math.PI,40),vs:z(0,1,12),at:(e,n,r)=>c(e,Math.max(.001,n)*t(e),a+.005+(1-n)*.003,r),paint:(e,t)=>({c:t>.92?q(i,.85):q(i,.95+.05*Math.sin(e*7)),kind:L.linen}),weights:$}),r.shell(Math.PI,r.phiAt(Math.PI,.09),a+.012,o);let s=Z(o.x,o.y,o.z);G(e.B.garment,s,[.018,.014,.012],()=>({c:q(i,.85),kind:L.linen}),$,10,6);for(let t of[-1,1]){let n=[s,s.clone().add(new j(t*.012,-.03,-.012)),s.clone().add(new j(t*.022,-.07,-.016))];W(e.B.garment,new U(n,10,new j(0,0,-1)),{radius:e=>[.003,.016*(1-e*.5)],paint:()=>({c:q(i,.9),kind:L.linen}),weights:e=>[Y.head,1-V(-.02,-.08,e.y-av),Y.spine,V(-.02,-.08,e.y-av)],seg:6,steps:8})}}else if(i===`pointed_hat`){let t=s(.17),r=t.reduce((e,t)=>e+Math.hypot(t.x,t.z),0)/t.length,i=q(n.tunic,.9);R(e.B.garment,{us:B(32,-Math.PI),vs:[0,.4,1],wrapU:!0,flip:!0,at:(e,t,n)=>{let i=r+.004+t*.075;return Z(Math.sin(e)*i,.166-t*t*.018-Math.cos(e)*.006,Math.cos(e)*i*1.05-.004,n)},paint:()=>({c:q(i,.92),kind:L.wool}),weights:$}),R(e.B.garment,{us:B(32,-Math.PI),vs:z(0,1,12),wrapU:!0,flip:!0,at:(e,t,n)=>{let i=(r+.012)*(1-V(.06,1,t))**1.1+.002,a=t**2.2,o=.158-Math.cos(e)*.006*(1-t)+t*.31-a*.04;return Z(Math.sin(e)*i+a*.05,o,Math.cos(e)*i*1.05-.004-a*.08,n)},paint:(e,t)=>({c:q(i,.95+.08*t),kind:L.wool}),weights:$}),R(e.B.garment,{us:B(32,-Math.PI),vs:[0,1],wrapU:!0,flip:!0,at:(e,t,n)=>{let i=r+.015;return Z(Math.sin(e)*i,.166-Math.cos(e)*.006*(1-t)+t*.026,Math.cos(e)*i*1.05-.004,n)},paint:()=>i8(n.trim),weights:$})}else i===`mail_coif`||i===`kettle_hat`||i===`nasal_helm`?(u5(e,!0),i!==`mail_coif`&&l5(e,i)):(i===`veil`||i===`wimple`)&&d5(e,i===`wimple`)}function l5(e,t){let{head:n}=e,r=new j,i=e.crown+.013+.01,a=n5,o=((e,t)=>{let a=[];for(let e=0;e<=32;e++){let o=e/32*Math.PI*2-Math.PI;n.shell(o,n.phiAt(o,.19),i+t,r),a.push(Z(r.x,r.y,r.z))}return a})(.19,.004),s=o.reduce((e,t)=>e+t.x,0)/o.length,c=o.reduce((e,t)=>e+t.z,0)/o.length,l=1.83+i+(t===`nasal_helm`?.07:.02);if(R(e.B.metal,{us:z(-Math.PI,Math.PI,32),vs:z(0,1,10),at:(e,n,r)=>{let i=Math.round((e+Math.PI)/(Math.PI*2)*32),a=o[Math.min(32,Math.max(0,i))],u=t===`nasal_helm`?1-n:Math.cos(n*Math.PI/2),d=H(a.y,l,t===`nasal_helm`?n:Math.sin(n*Math.PI/2));return r.set(s+(a.x-s)*u,d,c+(a.z-c)*u)},paint:(e,t)=>({c:q(a,.95+.1*t)}),weights:$,flip:!0}),W(e.B.metal,new U(o,64),{radius:()=>[.006,.006],paint:()=>({c:q(a,.85)}),weights:$,seg:6,steps:64}),t===`kettle_hat`)R(e.B.metal,{us:z(-Math.PI,Math.PI,32),vs:[0,.5,1],at:(e,t,n)=>{let r=Math.round((e+Math.PI)/(Math.PI*2)*32),i=o[Math.min(32,Math.max(0,r))],a=i.x-s,l=i.z-c,u=Math.hypot(a,l)||1,d=.055*t;return n.set(i.x+a/u*d,i.y-.004-.022*t*t,i.z+l/u*d)},paint:(e,t)=>({c:q(a,.9-.08*t)}),weights:$,flip:!0}),R(e.B.metal,{us:z(-Math.PI,Math.PI,32),vs:[1,.5,0],at:(e,t,n)=>{let r=Math.round((e+Math.PI)/(Math.PI*2)*32),i=o[Math.min(32,Math.max(0,r))],a=i.x-s,l=i.z-c,u=Math.hypot(a,l)||1,d=.055*t;return n.set(i.x+a/u*d,i.y-.008-.022*t*t,i.z+l/u*d)},paint:()=>({c:q(a,.6)}),weights:$,flip:!0});else{n.shell(0,n.phiAt(0,.19),i+.006,r);let t=Z(r.x,r.y,r.z);n.shell(0,n.phiAt(0,.13),.012,r);let o=Z(r.x,r.y,r.z);W(e.B.metal,new U([t,t.clone().lerp(o,.5).add(new j(0,0,.006)),o],8),{radius:e=>[.0028,.0065-e*.0015],paint:()=>({c:q(a,.92)}),weights:$,seg:6,steps:6})}}function u5(e,t=!1){let{C:n,head:r,m:i}=e,a=t?n5:n.accent,o=t?L.mail:L.wool,s=e.crown,c=t?.013:.018,l=(e,n)=>t?.012*Math.exp(-(((Math.abs(e)-Math.PI/2)/.45)**2))*Math.exp(-(((n-.1)/.06)**2)):0,u=new j,d=t?.172:.215,f=e=>e>d||e<-.005?0:Math.sin((e+.005)/(d+.005)*Math.PI)**.55*(t?.95:1.02),p=[...z(.28,0,12),...z(-.03,-.2,4)],m=(e,n,a,o)=>{let u=a?-.006:0;if(n>=.02){let i=Math.min(n,.262),a=n>.262?1e-4:r.phiAt(e,i);if(r.shell(e,a,s+c+l(e,n)+u+(t?0:Math.max(0,-Math.cos(e))*.012),o),n>.262&&(o.y=.262+s+c+.002+u),n<.11){let e=V(.11,.02,n),r=Math.hypot(o.x,o.z),i=H(r,t?.098:.105,e);o.x*=i/r,o.z*=i/r}return Z(o.x,o.y,o.z,o)}let d=V(.02,-.2,n),f=i.shX+.05*i.w,p=Math.min(1,d/.6)**.65,m=1+.045*d*Math.sin(e*11),[h,g]=mg(e,(H(.095,f,p)+u)*m,(H(.095,.14*i.w+.03,p)+u)*m,2.3),_=Math.abs(Math.sin(e)),v=Math.abs(Math.cos(e))**4*d*.05;return o.set(h,1.578-d*H(.21,.17,_)-v,g)},h=z(-1,1,24),g=[...h.map(e=>({u:e,inner:!1})),...[...h].reverse().map(e=>({u:e,inner:!0}))];if(R(e.B.garment,{us:g.map((e,t)=>t),vs:p.map((e,t)=>t),wrapU:!0,at:(e,t,n)=>{let r=g[Math.round(e)],i=p[Math.round(t)],a=f(i),o=Math.PI+r.u*(Math.PI-a);return m(o,i,r.inner,n)},paint:(e,r)=>{let i=g[Math.round(e)],s=p[Math.round(r)];if(i.inner)return t?{c:q(n5,.45),kind:L.mail}:{c:q(a,.55),kind:L.linen};let c=Math.abs(i.u)>.93&&f(s)>.05;return t&&c?{c:q(n.leather,.8),kind:L.leather}:{c:c?q(a,.85):a,kind:o}},weights:e=>{let t=V(.04,-.06,e.y-av);return[Y.head,1-t,Y.spine,t]}}),t)return;r.shell(Math.PI,.35,s+.02,u);let _=Z(u.x,u.y,u.z),v=[_,_.clone().add(new j(0,-.06,-.05)),_.clone().add(new j(.01,-.22,-.1)),_.clone().add(new j(.02,-.45,-.1))];W(e.B.garment,new U(v,24),{radius:e=>{let t=H(.03,.009,e**.6)*hg(e,0,.05);return[t,t]},paint:()=>({c:q(a,.95),kind:o}),weights:e=>{let t=V(.1,-.12,e.y-av);return[Y.head,1-t,Y.spine,t]},seg:10,steps:14})}function d5(e,t){let{C:n,head:r,m:i}=e,a=K(`#f1ece0`),o=t?a:J(n.accent,a,.35),s=e.crown,c=z(-1,1,30),l=[...c.map(e=>({u:e,inner:!1})),...[...c].reverse().map(e=>({u:e,inner:!0}))],u=z(0,1,16),d=e=>H(0,1.35,V(.18,.5,e)),f=(e,t,n,a)=>{let o=d(t),c=Math.PI+e*(Math.PI-o),l=(n?-.004:0)+s+.01;if(t<.5){let e=H(.258,.1,t/.5),n=t<.02?.001:r.phiAt(c,Math.min(e,.255));return r.shell(c,n,l+Math.max(0,-Math.cos(c))*.01,a),e>.255&&(a.y=Math.max(a.y,e+l)),Z(a.x,a.y,a.z,a)}let u=(t-.5)/.5;r.shell(c,r.phiAt(c,.1),l+.01,a);let f=Math.hypot(a.x,a.z),p=H(.1,-.2-Math.max(0,-Math.cos(c))*.08,u),m=f+u**1.4*(i.shX*.55)+u*.02*Math.sin(e*12);return a.set(Math.sin(c)*m,av+p,Math.cos(c)*m-u*.03)};R(e.B.garment,{us:l.map((e,t)=>t),vs:u,wrapU:!0,at:(e,t,n)=>{let r=l[Math.round(e)];return f(r.u,t,r.inner,n)},paint:e=>({c:l[Math.round(e)].inner?q(o,.7):o,kind:L.linen}),weights:e=>{let t=V(.03,-.12,e.y-av);return[Y.head,1-t,Y.spine,t]}}),t&&R(e.B.garment,{us:B(28,-Math.PI),vs:z(0,1,8),wrapU:!0,at:(e,t,n)=>{let r=Math.max(0,Math.cos(e)),i=H(H(.1,.012,r**1.5),-.13,t),a=H(.09,.13,V(0,-.13,i)),o=H(.098,.068,V(.012,-.035,i))+V(-.035,-.13,i)*.05,s=H(H(.078,.12,V(0,-.13,i))+.012,o,r**2);return n.set(Math.sin(e)*a,av+i-r*.02*t,Math.cos(e)*s)},paint:()=>({c:a,kind:L.linen}),weights:e=>{let t=V(.04,-.1,e.y-av);return[Y.head,1-t,Y.spine,t]}})}function f5(e=`#8a2430`,t=`#e8e2c8`){let n=new as,r=new as,i=ah(e,{rough:.6}),a=ah(t,{rough:.6});for(let e=0;e<6;e++){let t=e/6,n=(e+1)/6,o=e=>.034-e*.02,s=new N(new eu(o(n),o(t),2.75/6,10),e%2?a:i);s.position.y=.25+(t+n)/2*2.75,r.add(s)}let o=new N(new eu(.034,.026,.55,10),i);o.position.y=-.03,r.add(o);let s=new N(new eu(.03,.03,.16,10),ah(`#3a2418`,{rough:.9,detail:`leather`}));s.position.y=0,r.add(s);let c=ah(`#b8bcc4`,{rough:.35,metal:.8}),l=new N(new tu(.15,.24,16,1,!0),c);l.material=c.clone(),l.material.side=2,l.position.y=.2,r.add(l);let u=new as;u.add(new N(new eu(.03,.02,.07,8),c));for(let e=0;e<3;e++){let t=new N(new tu(.012,.06,5),c),n=e/3*Math.PI*2;t.position.set(Math.cos(n)*.025,.06,Math.sin(n)*.025),u.add(t)}return u.position.y=3.02,r.add(u),r.rotation.x=Math.PI/2,n.add(r),n.traverse(e=>{e.castShadow=!0}),n}let p5={infant:1,child:.6,teen:.9,adult:1,elder:.97},m5={infant:1,child:1.3,teen:1.06,adult:1,elder:1},h5=/* @__PURE__ */ `pelvisY.spine.spineTwist.neck.neckTurn.shLx.shLy.shLz.elL.shRx.shRy.shRz.elR.hipL.kneeL.hipR.kneeR.hipLz.hipRz.lie.gripL.gripR.wristL.wristR.twistL.twistR.ankleL.ankleR`.split(`.`);function g5(){return{pelvisY:.92,spine:0,spineTwist:0,neck:0,neckTurn:0,shLx:0,shLy:0,shLz:.08,elL:-.12,shRx:0,shRy:0,shRz:.08,elR:-.12,hipL:0,kneeL:0,hipR:0,kneeR:0,hipLz:0,hipRz:0,lie:0,gripL:.1,gripR:.1,wristL:.05,wristR:.05,twistL:0,twistR:0,ankleL:0,ankleR:0}}let _5={eat:[.2,.6],read:[.3,.3],talk:[-.3,-.3],joke:[-.35,-.35],laugh:[-.2,-.2],flirt:[-.15,-.25],kiss:[-.1,-.1],argue:[.75,.75],sulk:[.55,.55],cook:[.35,.65],wash:[.15,.15],warm:[-.4,-.4],sleep:[.3,.3],garden:[.5,.55],hug:[-.25,-.25],think:[.2,.55],reach:[-.45,-.45],watch:[.15,.15],relax:[.25,.25],play:[.35,.35],tend:[.45,.5],dance:[-.15,-.15],confused:[-.1,-.2],dress:[.4,.4],fish:[.85,1]},e7={talk:[-.35,-.85],joke:[-.7,-.7],flirt:[-.3,-.45],confused:[-1.15,-1.15],dance:[-.5,-.5],argue:[.3,.3],laugh:[-.2,-.2],hug:[.15,.15],play:[-.3,-.3]},t7=[.82,.95,1.06,1.18],n7=new j(.045,-.02,.015);function r7(e){let t=e%9/1.4;if(t>=1)return{reach:0,leaf:0};let n=Math.sin(Math.PI*Math.min(1,t*1.15)),r=Math.max(0,Math.min(1,(t-.3)/.45));return{reach:n,leaf:r*r*(3-2*r)}}let i7={bowl:{at:new j(0,.02,0),offset:new j(0,-.05,.07),spine:.07,neck:.23},cup:{at:new j(0,.05,.03),offset:new j(0,-.006,.028),spine:0,neck:-.22,axis:new j(0,-.35,-1).normalize()},bread:{at:new j(0,0,.05),offset:new j(0,-.01,.04),spine:.07,neck:.23}},a7={bowl:.5,bread:.6,book:.35,pot:.55,lute:.4,rod:1,lance:.9,cup:.8,sword:1};function o7(e,t,n,r,i){let a=_5[t];if(a){let n=t===`talk`||t===`joke`||t===`flirt`?.18*Math.sin(r*3.1+i):0;e.gripL=a[0]+n,e.gripR=a[1]-n;let o=e7[t];o&&(e.twistL=o[0]+.12*Math.sin(r*1.3+i),e.twistR=o[1]-n*1.4+.1*Math.sin(r*1.7+i*2))}else e.gripL+=.04*Math.sin(r*.7+i),e.gripR+=.04*Math.sin(r*.6+i*1.7);n&&(e.gripR=a7[n],e.wristR=n===`pot`?-.15:.1,n===`bowl`&&(e.twistR=-Math.PI/2))}function s7(e){let t=Math.abs(.92-e.pelvisY);if(e.pelvisY=.92-t,t<1e-4)return;let n=nm(t,.42);e.hipL-=n,e.hipR-=n,e.kneeL+=2*n,e.kneeR+=2*n}function c7(e,t,n){let r=t?Math.sin(n*9)*.03:0;Object.assign(e,{pelvisY:.52,spine:-.03+r,hipL:-.95,kneeL:1.2,hipR:-.95,kneeR:1.2,hipLz:.42,hipRz:.42,shLx:-.22,shLz:.02,elL:-.95,shRx:-.22,shRz:.02,elR:-.95})}function l7(e,t){let n=(e,n)=>Math.max(0,Math.min(1,(t-e)/(n-e))),r=n(0,.3),i=n(.3,.7),a=n(.7,1);if(Object.assign(e,{shLx:-1.5*r,elL:-.5*r,shRx:-1.3*r,elR:-.7*r,hipL:-1.25*r,kneeL:1.5*r,pelvisY:e.pelvisY-.05*r,spine:.15*r}),i>0&&(e.hipR=-.5*i,e.hipRz=1.1*Math.sin(Math.PI*Math.min(1,i*1.2)),e.kneeR=.3*i,e.spine=.15+.25*i,e.kneeL=1.5-.6*i),a>0){let t=g5();c7(t,!1,0);for(let n of h5)e[n]=e[n]+(t[n]-e[n])*a}}function u7(e,t){switch(t){case`sit`:Object.assign(e,{pelvisY:.52,hipL:-1.5,kneeL:1.5,hipR:-1.5,kneeR:1.5,spine:-.04});break;case`kneel`:Object.assign(e,{pelvisY:.5,hipL:-.06,kneeL:1.55,hipR:-.06,kneeR:1.55,hipLz:.07,hipRz:.07,spine:.3});break;case`squat`:Object.assign(e,{pelvisY:.36,hipL:-1.85,kneeL:2.2,hipR:-1.85,kneeR:2.2,spine:.25});break;case`bathe`:Object.assign(e,{pelvisY:.32,hipL:-1.35,kneeL:.7,hipR:-1.35,kneeR:.7,spine:-.15});break;case`lie`:Object.assign(e,{lie:1,neck:.95,shLz:.12,shRz:.12,hipL:-.05,hipR:-.05,kneeL:.1,kneeR:.1})}}function d7(e,t){let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)}function f7(e,t=0){return Math.sin(e*.37+t)*.5+Math.sin(e*.71+t*2.3)*.3+Math.sin(e*1.33+t*4.1)*.2}let p7=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function m7(e){let t=Math.floor(e/4.4),n=e/4.4-t,r=d7(t,1),i=d7(t,2)<.16,a=.42+.22*r,o=(e,t)=>p7((n-e*a)/((t-e)*a)),s=i?Math.sin(Math.PI*Math.min(1,n/.8))*(d7(t,3)<.5?-1:1):0;return i?{reach:0,lift:0,chew:Math.max(0,1-n*3)*.6,look:s}:{reach:o(0,.14)*(1-o(.16,.34)),lift:o(.18,.46)*(1-o(.62,.95)),chew:n>.46*a?Math.max(0,1-(n-.46*a)/(1.05-.46*a)):0,look:0}}function h7(e){let t=Math.floor(e/6.2),n=e/6.2-t;if(d7(t,5)<.18)return{lift:0,tilt:0,swallow:0};let r=d7(t,6)<.3?1.5:1,i=(e,t)=>p7((n-e)/(t-e)),a=.14+.2*r,o=i(.02,.14)*(1-i(a+.04,a+.18)),s=i(.14,.2)*(1-i(a,a+.06));return{lift:o,tilt:s,swallow:s>.5?Math.max(0,Math.sin(n*6.2*5.5)):0}}function g7(e,t,n){let r=Math.sin(t*1.5);if(e.spine+=r*.008,e.shLz+=r*.01,e.shRz+=r*.01,e.neck+=f7(t,1)*.03,e.neckTurn+=f7(t*.8,2)*.07,n){e.spineTwist+=f7(t*.5,3)*.035;let n=f7(t*.35,4)*.06;e.hipLz+=n,e.hipRz-=n}}function _7(e,t,n,r){let i=Math.sin;switch(t){case`idle`:e.neckTurn+=i(n*.35)*.3*i(n*.13);break;case`eat`:{let t=m7(n);Object.assign(e,{shLx:-.52+.04*t.reach,elL:-1.3,shLz:-.06,shRx:-.5-.62*t.lift+.14*t.reach,elR:-1.15-.95*t.lift+.25*t.reach,shRz:-.06-.12*t.lift}),e.spine+=.05+.05*t.reach+.02*t.lift,e.neck+=.16+.12*t.reach+.07*t.lift,e.neckTurn+=t.look*.35,r===`stand`&&Object.assign(e,{shLx:-.06,elL:-.32,shLz:.1});break}case`drink`:{let t=h7(n);Object.assign(e,{shLx:-.3,elL:-.95,shLz:-.04,shRx:-.42,elR:-1.35,shRz:-.04}),r===`stand`&&Object.assign(e,{shLx:-.06,elL:-.32,shLz:.1,shRx:-.22,elR:-1.5}),e.neck+=.08-.3*t.tilt,e.spine+=.02-.03*t.tilt;break}case`read`:Object.assign(e,{shLx:-.75,elL:-1.15,shLz:-.22,shRx:-.75,elR:-1.15,shRz:-.22}),e.neck+=.38,e.neckTurn+=i(n*.25)*.08;break;case`talk`:{let t=eS(n,0);e.neck+=t.stress*.12,e.shRx=-.35-.3*Math.max(0,i(n*2.7))*(.4+.6*t.on),e.elR=-.9-.35*i(n*2.1),e.shLx=-.1-.15*Math.max(0,i(n*1.7+2)),e.elL=-.5,e.neck+=i(n*2.3)*.04,e.spine+=i(n*1.1)*.03;break}case`joke`:Object.assign(e,{shLx:-.6+.45*i(n*4.5),shLz:.45,elL:-1.1,shRx:-.6-.45*i(n*4.5),shRz:.45,elR:-1.1}),e.spine+=i(n*3)*.08;break;case`laugh`:Object.assign(e,{shLx:-.35,elL:-1.45,shLz:-.1,shRx:-.35,elR:-1.45,shRz:-.1}),e.spine+=-.14+i(n*11)*.06,e.neck+=-.25;break;case`cook`:{let t=p7(.5+f7(n*.6,5)*1.4),r=n*3.5+f7(n,6)*.8;Object.assign(e,{shRx:-.85+.12*i(r)*t,shRz:.1+.15*Math.cos(r)*t,elR:-.7-.1*(1-t),shLx:-.35-.2*(1-t),elL:-.7-.4*(1-t)}),e.neck+=.12+.12*(1-t),e.spine+=.04}e.spine+=.15,e.neck+=.3;break;case`wash`:{let t=.6+.4*p7(.5+f7(n*.7,7));Object.assign(e,{shLx:-1.25,elL:-2.1,shLz:-.28+.08*t*i(n*7),shRx:-1.25,elR:-2.1,shRz:-.28+.08*t*i(n*7+1+f7(n,8))})}e.spine+=.28,e.neck+=.35;break;case`warm`:Object.assign(e,{shLx:-1,elL:-.35,shLz:-.12+.04*i(n*5),shRx:-1,elR:-.35,shRz:-.12+.04*i(n*5+2)}),e.spine+=.06;break;case`sleep`:e.spine+=i(n*1.2)*.02,e.neck+=-.08,e.neckTurn+=.25;break;case`garden`:{let t=p7((f7(n*.3,9)-.55)*5),r=n*3+f7(n,10)*1.2,a=1-t;Object.assign(e,{shLx:-.95*a-.2*t+.3*i(r)*a,elL:-.4-.5*t,shRx:-.95*a-.2*t+.3*i(r+1.6)*a,elR:-.4-.5*t}),e.spine+=.06*a*(1+i(r)),e.neck+=.15*a}e.neck+=.45;break;case`hug`:Object.assign(e,{shLx:-1.35,shLz:.3,elL:-1,shRx:-1.35,shRz:.3,elR:-1}),e.neck+=.1,e.neckTurn+=.35;break;case`think`:{let t=i(n*.9)>.85;Object.assign(e,{shRx:-.95,elR:-2.25,shRz:-.2,shLx:t?-1.1:-.55,elL:t?-.5:-1.2}),e.neck+=.32;break}case`reach`:Object.assign(e,{shRx:-1.05+.15*i(n*3+f7(n,11)),elR:-.35-.15*p7(.5+f7(n*.5,12)),shLx:-.25+.1*f7(n*.4,13),elL:-.4}),e.neckTurn+=f7(n*.6,14)*.12,e.spine+=.22,e.neck+=.2;break;case`swordplay`:{let t=n%7.2/7.2,r={shRx:-.95,shRz:.12,elR:-1.35,twist:-.12,lean:.06},a={shRx:-2.55,shRz:.32,elR:-1.55,twist:-.32,lean:-.04},o={shRx:-.55,shRz:-.12,elR:-.25,twist:.38,lean:.24},s={shRx:-.7,shRz:.15,elR:-1.9,twist:-.2,lean:.02},c={shRx:-1.45,shRz:-.05,elR:-.08,twist:.12,lean:.2},l={shRx:-1.35,shRz:.75,elR:-1.25,twist:-.5,lean:.04},u={shRx:-1.25,shRz:-.45,elR:-.2,twist:.45,lean:.14},d=[[0,r],[.1,r],[.2,a],[.235,o],[.33,o],[.42,r],[.5,s],[.53,c],[.6,c],[.68,l],[.715,u],[.79,u],[.9,r],[1,r]],f=0;for(;f<d.length-2&&t>d[f+1][0];)f++;let[p,m]=d[f],[h,g]=d[f+1],_=p7((t-p)/Math.max(1e-6,h-p)),v=(e,t)=>e+(t-e)*_;Object.assign(e,{shRx:v(m.shRx,g.shRx),shRz:v(m.shRz,g.shRz),elR:v(m.elR,g.elR),shLx:-.55+.1*i(n*1.3),shLz:.42,elL:-.75}),e.spineTwist+=v(m.twist,g.twist),e.spine+=v(m.lean,g.lean),e.neckTurn-=v(m.twist,g.twist)*.6,e.neck+=.06,e.kneeL+=.18,e.kneeR+=.18+v(m.lean,g.lean)*.4,e.hipL+=.08+v(m.lean,g.lean)*.5,e.hipR+=.12;break}case`fish`:{let t=n%14/14,r=t<.08?Math.sin(t/.08*Math.PI):0;Object.assign(e,{shRx:-.85-r*1.2+.04*i(n*.8),elR:-.55+r*.3,shRz:.05,shLx:-.75-r*.6,elL:-1.05,shLz:.25}),e.neck+=.18,e.spine+=.04;break}case`watch`:e.neckTurn+=i(n*.4)*.55,e.neck+=-.05,r===`sit`&&Object.assign(e,{shLx:-.45,elL:-.9,shRx:-.45,elR:-.9});break;case`bathe`:Object.assign(e,{shLz:.55,shLx:-.35,elL:-1.1,shRz:.55,shRx:-.35,elR:-1.1}),e.neck+=-.12;break;case`relax`:Object.assign(e,{shLx:-2.7,elL:-1.9,shLz:.3,shRx:-2.7,elR:-1.9,shRz:.3});break;case`dress`:{let t=.5+.5*i(n*2.2);Object.assign(e,{shLx:-.6-2.1*t,elL:-.4-1.2*t,shRx:-.6-2.1*t,elR:-.4-1.2*t,shLz:.25,shRz:.25}),e.spine+=i(n*4.4)*.05,e.neck+=.1*t;break}case`flirt`:Object.assign(e,{shRx:-2.3+.15*i(n*2),elR:-2,shRz:.15,shLx:-.2,elL:-.4}),e.spine+=.1+i(n*1.3)*.04,e.neckTurn+=i(n*1.1)*.15,e.neck+=-.05;break;case`kiss`:Object.assign(e,{shLx:-1.2,shLz:.15,elL:-1.3,shRx:-1.2,shRz:.15,elR:-1.3}),e.spine+=.18,e.neck+=.05,e.neckTurn+=.25;break;case`argue`:Object.assign(e,{shRx:-1.1-.35*Math.max(0,i(n*5)),elR:-.3,shRz:-.05,shLx:-.2,shLz:.55,elL:-1.9}),e.spine+=.12+i(n*5)*.04,e.neck+=-.08+i(n*5)*.05;break;case`sulk`:Object.assign(e,{shLx:-.55,elL:-1.5,shLz:-.25,shRx:-.55,elR:-1.5,shRz:-.25}),e.neck+=.35,e.spine+=.1;break;case`play`:Object.assign(e,{shLx:-.95,shLy:.1,shLz:-.28,elL:-1.45,shRx:-.38+.06*i(n*8),shRy:0,shRz:-.22,elR:-1.35}),e.neck+=.15,e.neckTurn+=i(n*.8)*.2,e.spine+=i(n*2)*.03;break;case`tend`:Object.assign(e,{shLx:-.95,elL:-.55,shLz:-.1+.06*i(n*1.8),shRx:-.95,elR:-.55,shRz:-.1-.06*i(n*1.8)}),e.spine+=.38+i(n*1.8)*.03,e.neck+=.35;break;case`dance`:{let t=i(n*4.4);e.pelvisY=.92-.045*Math.abs(t),Object.assign(e,{shLx:-1.9+.45*t,shLz:.5,elL:-.7,shRx:-1.9-.45*t,shRz:.5,elR:-.7}),e.spineTwist+=i(n*2.2)*.28,e.neckTurn+=i(n*2.2)*.22,e.hipL=.3*Math.max(0,i(n*2.2)),e.hipR=.3*Math.max(0,-i(n*2.2));break}case`confused`:Object.assign(e,{shLz:.45,shLx:-.35,elL:-1.2,shRz:.45,shRx:-.35,elR:-1.2}),e.neckTurn+=i(n*1.5)*.35}}let e9={walk:{hip:[-.64,.4],knee:[.06,.98],ankle:[-.2,.5],shx:[-.4,.32],shz:[.05,.13],el:[-.55,-.2],spine:[.015,.045],spineTwist:[-.08,.08],pelvisY:[-.04,0]},jog:{hip:[-.95,.5],knee:[.12,1.7],ankle:[-.3,.75],shx:[-.85,.5],shz:[.06,.16],el:[-1.5,-1.1],spine:[.15,.22],spineTwist:[-.13,.13],pelvisY:[-.07,0]}},t9={hipL:`hip`,hipR:`hip`,kneeL:`knee`,kneeR:`knee`,ankleL:`ankle`,ankleR:`ankle`,shLx:`shx`,shRx:`shx`,shLz:`shz`,shRz:`shz`,elL:`el`,elR:`el`,spine:`spine`,spineTwist:`spineTwist`,pelvisY:`pelvisY`};function n9(e,t){let n=t?fp:dp,r=e9[t?`jog`:`walk`],i=(e/(Math.PI*2)%1+1)%1*n.length,a=Math.floor(i)%n.length,o=(a+1)%n.length,s=i-Math.floor(i),c={};return up.forEach((e,t)=>{let i=n[a][t]+(n[o][t]-n[a][t])*s,[l,u]=r[t9[e]];c[e]=l+(u-l)*i}),c}function r9(e,t,n,r,i=!1){i&&(t+=.45*Math.sin(t));let a=Math.sin(t),o=n9(t,n);e.hipL=o.hipL,e.hipR=o.hipR,e.kneeL=o.kneeL,e.kneeR=o.kneeR,e.ankleL=o.ankleL,e.ankleR=o.ankleR,e.pelvisY=.92+o.pelvisY,e.spine=o.spine,e.spineTwist=o.spineTwist,e.neckTurn=a*(n?.045:.025),i&&(e.hipR=e.hipR<0?e.hipR*.45:e.hipR*.8,e.kneeR=.08+.18*Math.max(0,Math.sin(t+1.9+Math.PI)),e.hipRz=.1*Math.max(0,-Math.sin(t)),e.pelvisY-=.03*Math.max(0,Math.sin(t)),e.spine+=.09+.05*Math.max(0,Math.sin(t)),e.spineTwist*=1.6),r?Object.assign(e,{shLx:-.5,elL:-1.15,shLz:-.08,shRx:-.5,elR:-1.15,shRz:-.08}):(e.shLx=o.shLx,e.shRx=o.shRx,e.shLz=o.shLz,e.shRz=o.shRz,e.elL=o.elL,e.elR=o.elR)}function i9(e,t,n){let r=n===`up`,i=Math.max(0,Math.sin(t+.6)),a=Math.max(0,Math.sin(t+.6+Math.PI)),o=r?.55:.22,s=r?.95:.35;e.hipL-=o*i,e.hipR-=o*a,e.kneeL+=s*i,e.kneeR+=s*a,r||(e.kneeL+=.22*a,e.kneeR+=.22*i),e.spine+=r?.16:-.04,e.neck+=r?-.08:.12,e.shLx*=.6,e.shRx*=.6}function a9(e,t,n){let r=e=>t.includes(e),i=Math.sin;r(`hotheaded`)?(Object.assign(e,{shLz:.42,shRz:.42,elL:-1.65,elR:-1.65}),e.spine-=.045,e.neckTurn+=i(n*1.7)*.12):r(`lazy`)?(e.spine+=.11,e.neck+=.12,e.shLz-=.08,e.shRz+=.03,e.pelvisY-=.025):r(`gloomy`)?(e.spine+=.08,e.neck+=.22,e.shLz-=.05,e.shRz-=.05):r(`hardworking`)?(Object.assign(e,{shLx:-.05,shLz:.13,elL:-.42,shRx:-.05,elR:-.3}),e.spine-=.025):r(`bookish`)||r(`solitary`)?(Object.assign(e,{shLx:-.32,elL:-1.15,shLz:-.08,shRx:-.18,elR:-.65}),e.neck+=.09,e.neckTurn+=i(n*.23)*.16):r(`social`)||r(`family`)?(e.shLz+=.13,e.shRz+=.13,e.shRx-=Math.max(0,i(n*.8))*.18,e.elR-=.25):r(`romantic`)&&(e.shRx=-.28,e.elR=-1.05,e.spine+=i(n*.65)*.025,e.neckTurn+=i(n*.5)*.12),(r(`cheerful`)||r(`mischievous`))&&(e.pelvisY+=Math.max(0,i(n*(r(`mischievous`)?3.4:2.1)))*.012,e.neckTurn+=i(n*.9)*.09,e.spineTwist+=i(n*.7)*.035)}let o9=[`neck`,`stretch`,`shoulders`,`scratch`,`glance`,`rubHands`,`brushDown`,`hips`];function s9(e,t=!1){let n=Math.floor(e/11),r=e=>{let t=Math.sin(n*78.233+e*12.9898)*43758.5453;return t-Math.floor(t)};if(r(1)<.3)return null;let i=t?[`neck`,`stretch`,`shoulders`,`scratch`,`glance`,`rubHands`]:o9,a=i[Math.floor(r(2)*i.length)],o=r(3)*7.8,s=(e-n*11-o)/3.2;if(s<0||s>=1)return null;let c=Math.min(1,s/.22,(1-s)/.22);return{habit:a,k:c*c*(3-2*c),u:s}}function c9(e,t,n){let r=s9(t,n);if(!r)return;let{k:i,u:a}=r,o=t=>{for(let[n,r]of Object.entries(t))e[n]+=(r-e[n])*i},s=Math.sin;switch(r.habit){case`neck`:o({shRx:-2.67,shRy:.8,shRz:-.15,elR:-2.2,wristR:.3,gripR:.25}),e.neck+=.22*i,e.neckTurn+=s(a*18)*.05*i;break;case`stretch`:{let t=Math.sin(Math.PI*Math.min(1,a*1.25));o({shLx:-2.7*t,shRx:-2.7*t,shLz:.25,shRz:.25,elL:-.5*t,elR:-.5*t,gripL:-.4,gripR:-.4}),e.spine-=.12*t*i,e.neck-=.25*t*i;break}case`shoulders`:e.shLz+=s(a*Math.PI*4)*.12*i,e.shRz+=s(a*Math.PI*4+1.5)*.12*i,e.neckTurn+=s(a*Math.PI*2)*.3*i,e.neck-=.08*i;break;case`scratch`:o({shLx:-2.15,shLy:-.4,shLz:.05,elL:-2,wristL:.35,gripL:.55}),e.neckTurn-=.18*i,e.shLz+=s(a*30)*.03*i;break;case`glance`:e.neckTurn+=+i,e.spineTwist+=.28*i;break;case`rubHands`:o({shLx:-.55,shRx:-.55,shLy:-.55,shRy:.55,shLz:-.05,shRz:-.05,elL:-1.35,elR:-1.35,twistL:-.8,twistR:-.8,gripL:.15,gripR:.15}),e.elL+=s(a*40)*.08*i,e.elR-=s(a*40)*.08*i;break;case`brushDown`:o({shLx:-.45+s(a*22)*.25,shRx:-.45-s(a*22)*.25,elL:-.9,elR:-.9,shLy:-.3,shRy:.3,gripL:-.2,gripR:-.2,twistL:.6,twistR:.6}),e.neck+=.35*i,e.spine+=.06*i;break;case`hips`:o({shLx:.75,shRx:.75,shLy:-.12,shRy:.12,shLz:.2,shRz:.2,elL:-1.4,elR:-1.4,twistL:1.2,twistR:1.2,gripL:.35,gripR:.35}),e.hipLz+=.06*i,e.hipRz-=.06*i}}function l9(e,t,n,r){let i=Math.min(1,n/2),a=Math.sin;switch(t){case`happy`:case`confident`:e.spine-=.03*i,e.neck-=.08*i,e.pelvisY+=Math.abs(a(r*2.2))*.012*i;break;case`playful`:e.pelvisY+=Math.abs(a(r*4))*.02*i,e.neckTurn+=a(r*2)*.2*i;break;case`romantic`:e.neckTurn+=a(r*.8)*.25*i,e.spine+=a(r*1.2)*.03;break;case`sad`:e.neck+=.4*i,e.spine+=.14*i,e.shLz-=.05*i,e.shRz-=.05*i;break;case`angry`:Object.assign(e,{shLx:-.35*i,shLy:-1.05*i,shLz:.18*i,elL:-1.75*i,shRx:-.35*i,shRy:1.05*i,shRz:.18*i,elR:-1.75*i}),e.neck-=.05*i;break;case`embarrassed`:Object.assign(e,{shRx:-2.5*i,elR:-2.3*i,shRz:.05}),e.neck+=.3*i;break;case`tense`:case`afraid`:e.neckTurn+=a(r*3.1)*.25*i,e.shLz-=.1*i,e.shRz-=.1*i;break;case`bored`:e.neck+=.15*i,e.spine+=.06*i,e.neckTurn+=a(r*.2)*.4*i}}function u9(e){let t=e=>{let t=e+.92;return .16+.11*Math.min(1,Math.max(0,(1.44-t)/1.06))+.01},n=0,r=(e,r,i,a=0)=>{let o=e+.92;if(o<.33||o>1.3)return;let s=.5599999999999999-e,c=(r+i-t(e)*(1-.35*a))/s;c>0&&(n=Math.max(n,Math.asin(Math.min(1,c))))};for(let[t,n]of[[e.hipL,e.kneeL],[e.hipR,e.kneeR]]){let e=.46*Math.sin(t),i=-.46*Math.cos(t),a=e+.388*Math.sin(t+n),o=i-.388*Math.cos(t+n);r(i,e,.07),r((i+o)/2,(e+a)/2,.06),r(o,a,.055),t>0&&(r(-.2,.17+.3*Math.sin(t),.04,.7),r(-.3,.17+.36*Math.sin(t),.04,.7),r(-.42,.17+.48*Math.sin(t),.03,.8))}for(let t of[e.shLx,e.shRx]){if(t<=0)continue;let e=.5249999999999999;r(.5199999999999999-e*Math.cos(t),e*Math.sin(t)+.05,.02,1)}return n}function d9(e,t,n=!1){return n?{top:-.4,low:0}:{top:Math.max(-.02,e-Math.max(-.25,t)*.8),low:-Math.min(.5,Math.max(0,t-.3)*.8)}}let f9=null;function p9(){if(f9)return f9;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`,{willReadFrequently:!0}),n=t.createRadialGradient(32,32,2,32,32,31);return n.addColorStop(0,`rgba(0,0,0,0.55)`),n.addColorStop(.6,`rgba(0,0,0,0.25)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),f9=new rc(e)}let m9=new ea({visible:!1}),h9=new of(1,8,6),g9=new gl(1,1,2,8),_9=()=>({smile:.25,jaw:0,brow:0,inner:0,asym:0,lid:1,pucker:0,lookX:0,lookY:0});function eS(e,t){let n=Math.floor((e+t*3.7)/2.4),r=e=>{let r=Math.sin(n*91.7+t*13.1+e)*43758.5453;return r-Math.floor(r)},i=e+t*3.7-n*2.4,a=1.1+r(1)*1,o=tS(0,.12,i)*(1-tS(a-.15,a,i)),s=.25+r(2)*(a-.5);return{on:o,stress:o*Math.exp(-(((i-s)/.13)**2))}}function tS(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function nS(e,t,n){let r=_9(),i=.45+.55*Math.min(1,(e.emotionIntensity??0)/2);switch(e.emotion){case`happy`:case`confident`:case`inspired`:r.smile=.75*i,r.brow=.25*i;break;case`playful`:r.smile=.85*i,r.asym=.4*i,r.lid=.88;break;case`romantic`:r.smile=.55*i,r.lid=.78,r.brow=.15;break;case`sad`:r.smile=-.7*i,r.inner=.9*i,r.lid=.8,r.lookY=.12;break;case`angry`:r.smile=-.6*i,r.inner=-1*i,r.brow=-.35*i,r.lid=.84;break;case`embarrassed`:r.smile=.3,r.inner=.45*i,r.lid=.72,r.lookY=.2,r.lookX=.25;break;case`afraid`:case`tense`:r.smile=-.35*i,r.brow=.8*i,r.inner=.6*i,r.lid=1.18,r.jaw=Math.max(r.jaw,.14*i);break;case`uncomfortable`:r.smile=-.35*i,r.inner=.35*i;break;case`bored`:r.smile=-.1,r.lid=.66,r.brow=-.1}let a=Math.sin,o=eS(t,n),s=()=>o.on*Math.max(0,a(t*13.1+n)*.55+a(t*8.3+n*2)*.45)*.62;switch(e.activity){case`talk`:case`flirt`:r.jaw=s(),r.brow+=o.stress*.55,r.smile+=o.on*.1,e.activity===`flirt`&&(r.smile=Math.max(r.smile,.6),r.lid=.85,r.lookX=.15*a(t*.9));break;case`argue`:r.jaw=s()*1.2,r.inner-=o.stress*.3,r.smile=Math.min(r.smile,-.5),r.inner=-.9;break;case`joke`:case`laugh`:r.smile=1,r.jaw=.45+Math.abs(a(t*(e.activity===`laugh`?11:6)))*.4,r.lid=.55,r.brow=.3;break;case`eat`:{let e=m7(t+n);r.jaw=Math.max(e.lift>.85?.3*e.lift:0,e.chew*Math.max(0,a((t+n)*7.4))*.3),r.smile=Math.max(r.smile,.15);break}case`drink`:{let e=h7(t+n);r.jaw=e.lift>.8?.12+e.swallow*.05:0,r.pucker=e.lift*.35,r.lid=Math.min(r.lid,1-.35*e.tilt);break}case`kiss`:r.pucker=1,r.smile=0,r.lid=.1;break;case`sleep`:r.lid=0,r.smile=.05,r.jaw=.04,r.inner=0,r.brow=0;break;case`think`:r.inner=-.35,r.lookX=.35,r.lookY=-.2,r.smile=Math.min(r.smile,0),r.pucker=.25;break;case`confused`:r.asym=.9,r.smile=-.25;break;case`sulk`:r.smile=-.75,r.inner=.5,r.lookY=.25;break;case`read`:r.lookY=.35,r.lookX=.12*a(t*1.7);break;case`relax`:case`bathe`:r.smile=Math.max(r.smile,.45),r.lid=.62;break;case`dance`:r.smile=Math.max(r.smile,.85);break;case`tend`:case`play`:r.smile=Math.max(r.smile,.6),r.lookY=e.activity===`tend`?.3:.1;break;case`watch`:r.lookX=.3*a(t*.4);break;case`cook`:case`wash`:case`garden`:r.lookY=.3}return r}let rS=[`skin`,`garment`,`shoes`,`feet`,`bare`,`hat`,`hair`,`eye`,`metal`,`strands`],iS=/* @__PURE__ */ new Map;function aS(){let e=0;for(let t of iS.values())t.refs<=0&&e++;for(let[t,n]of iS){if(e<=8)break;if(!(n.refs>0)){for(let e of Object.values(n.geos))e?.dispose();iS.delete(t),e--}}}function oS(e,t,n=1){let r=`${t}|${n}|${JSON.stringify(e)}`,i=iS.get(r);return i?(iS.delete(r),iS.set(r,i),i.refs++):(i={...sS(e,t,n),refs:1},iS.set(r,i)),i}function sS(e,t,n=1){let r=`${t}|${n}|${JSON.stringify(e)}`,i=t===`adult`||t===`elder`,{B:a,m:o,head:s,C:c}=sg(n,()=>cS(e,t)),l={};for(let e of rS)a[e]&&a[e].vertexCount>0&&(l[e]=a[e].toGeometry(e===`garment`||e===`shoes`||e===`hat`,e===`skin`||e===`feet`||e===`bare`));let u=c.beard.r*.3+c.beard.g*.55+c.beard.b*.15,d={age:t===`elder`?1:i?.3:0,stubble:dS(e.beardStyle,u,e.sex,i),freckles:e.freckles,scar:e.scar};return{key:r,geos:l,m:o,face:s.f,skin:d}}function cS(e,t){let n=lv(e,t),r=new fy(e,t),i=_v(e),a={garment:new _h,shoes:new _h,feet:new _h,bare:new _h,hat:new _h,skin:new _h,hair:new _h,eye:new _h,metal:new _h,strands:new _h};e2(a,r,i,e,t),e4(a,n,i),n4(a,n,i);let o=e.wardrobe??e.outfit,s=o!==e.outfit,c=e.outfit===`surcoat`||e.outfit===`gown`||e.headwear===`crown`||e.headwear===`circlet`||s&&[`surcoat`,`gown`,`court_dress`].includes(o),l=c||e.outfit===`doublet`||e.outfit===`cotehardie`||s&&[`doublet`,`cotehardie`,`riding_coat`].includes(o),u={B:a,m:n,C:i,look:e,head:r,crown:a2(e.hairStyle),noble:c,fine:l};u8(u),l8(a.garment,i,e.clothPattern),c8(u);let d=new i2([a.garment,a.skin,a.bare],1.478);return o2(a,r,i,e,s5(e.headwear),n,d),d2(a,r,i,e.beardStyle,e.beardStyle===`braided`?new i2([a.garment,a.skin],1.512):void 0),c5({...u,B:{...a,garment:a.hat}}),{B:a,m:n,head:r,C:i}}function lS(e){let t=iS.get(e);t&&(t.refs=Math.max(0,t.refs-1),t.refs===0&&(iS.delete(e),iS.set(e,t),aS()))}function uS(e,t){let n=t===`adult`||t===`elder`,r=t===`elder`?.8+.2*e.greying:n?e.greying*.85:0;return{...e,hair:r>0?gh(e.hair,r):e.hair,beardColour:r>0&&(e.beardColour||e.greying>0)?gh(e.beardColour??e.hair,Math.min(1,r*1.2)):e.beardColour,beardStyle:n?e.beardStyle:`none`,outfit:sh(e.outfit,e.sex,t),wardrobe:e.outfit}}function dS(e,t,n,r){return e===`stubble`?t<.3?1:.6:e===`short`||e===`full`||e===`forked`||e===`braided`?t<.3?.85:.5:e===`goatee`?r&&t<.3?.4:.15:(e===`none`||e===`moustache`)&&r&&n===`male`&&t<.3?t<.12?.5:.32:0}let fS=new om(`wave`,[{t:0,pose:{}},{t:.35,pose:{shRx:-.35,shRz:1.05,elR:-1.85,twistR:-.2,wristR:.1,gripR:.05}},{t:.6,pose:{shRz:1.1,elR:-1.55,wristR:-.35}},{t:.85,pose:{shRz:1.05,elR:-1.9,wristR:.35}},{t:1.1,pose:{shRz:1.1,elR:-1.55,wristR:-.35}},{t:1.35,pose:{shRz:1.05,elR:-1.85,wristR:.2}}]),pS=e=>e.state.mounting!==void 0&&e.state.mounting<1,mS=e=>!pS(e)&&!e.state.riding&&!e.walking,hS=e=>mS(e)&&e.state.activity===`idle`&&e.state.posture===`stand`,gS=new rm(g5).add({name:`mount`,when:pS,apply:(e,t)=>l7(e,Math.max(0,t.state.mounting))}).add({name:`ride`,when:e=>!pS(e)&&!!e.state.riding,apply:(e,t)=>c7(e,t.state.moving,t.time)}).add({name:`walk`,when:e=>!pS(e)&&!e.state.riding&&e.walking,apply:(e,{state:t})=>r9(e,t.distanceWalked*(t.running?3.1:4.4),t.running,t.carrying,t.limp)}).add({name:`climb`,when:e=>!pS(e)&&!e.state.riding&&e.walking&&!!e.state.climb,apply:(e,{state:t})=>i9(e,t.distanceWalked*4.4,t.climb)}).add({name:`posture`,when:mS,apply:(e,t)=>u7(e,t.state.posture)}).add({name:`activity`,when:mS,apply:(e,{state:t,time:n,seed:r})=>_7(e,t.activity,t.activity===`dance`?n:n+r,t.posture)}).add({name:`life`,when:e=>mS(e)&&e.state.posture!==`lie`&&e.state.activity!==`sleep`,apply:(e,t)=>g7(e,t.time+t.seed,t.state.posture===`stand`)}).add({name:`traits`,when:hS,apply:(e,t)=>a9(e,t.state.traits??[],t.time+t.seed)}).add({name:`emotion`,when:e=>hS(e)&&!!e.state.emotion,apply:(e,t)=>l9(e,t.state.emotion,t.state.emotionIntensity??0,t.time)}).add({name:`habit`,when:e=>mS(e)&&!e.state.posing&&e.state.activity===`idle`&&!e.state.carrying&&(e.state.posture===`stand`||e.state.posture===`sit`),apply:(e,t)=>c9(e,t.time+t.seed*7,t.state.posture===`sit`)}).add({name:`hold`,when:e=>mS(e)&&!!e.state.carrying&&e.state.activity===`idle`,apply:(e,t)=>Object.assign(e,{shRx:-.14,elR:-1.22,shRz:.14,twistR:t.state.carrying===`pot`||t.state.carrying===`bowl`?-.6:0})}).add({name:`portrait`,when:e=>!!e.state.posing,apply:e=>{e.neckTurn=0,e.spineTwist=0}}).add({name:`plant feet`,when:e=>mS(e)&&e.state.posture===`stand`,apply:e=>s7(e)});(class e{root=new as;body;pelvis;spine;neck;head;shL;shR;elL;elR;hipL;hipR;kneeL;kneeR;bones=[];eyeTurn=0;waveAt=null;lastActivity;talkEnded=-1/0;lastBeat=-1;doubleBlink=!1;rest=[];handR=new as;handL=new as;openBook=new as;leaf=new as;bookGrips=/* @__PURE__ */ new Map;reading=null;shadow;props=/* @__PURE__ */ new Map;rodTip=new pr;fishLine=null;static _v=new j;pose=g5();face=_9();seed=Math.random()*100;handClock=0;nextBlink=1+Math.random()*3;blinkT=-1;meshes=[];bare=!1;bareMat=null;censor=null;chestCensor=null;female=!1;cacheKey=``;look=null;fullGeos={};farGeos=null;farKey=``;far=!1;headAnchor=new pr;stage;infant=null;cornersUp=0;constructor(e,t=`adult`,n=!1){this.stage=t;let r=fh(e);this.cornersUp=(r.mouthCorners-.5)*.0042;let i=uS(r,t);if(t===`infant`){this.shadow=new N,this.buildInfant(i);return}this.shadow=new N(new ts(.9,.9),new ea({map:p9(),transparent:!0,depthWrite:!1,opacity:.8})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.012,this.shadow.renderOrder=1,this.root.add(this.shadow);let a=oS(i,t,n?2:1);this.look=i,n?(this.farKey=a.key,this.farGeos=a.geos,this.far=!0):(this.cacheKey=a.key,this.fullGeos=a.geos);let o=pv(a.m,a.face);for(let e of iv){let t=new gs;t.name=e;let n=o[e];t.position.set(...n.pos),this.bones.push(t),this.rest.push(t.position.clone())}for(let e of iv){let t=o[e],n=this.bones[Y[e]];t.parent?this.bones[Y[t.parent]].add(n):this.root.add(n)}let s=e=>this.bones[Y[e]];this.body=s(`body`),this.body.rotation.order=`YXZ`,this.pelvis=s(`pelvis`),this.spine=s(`spine`),this.neck=s(`neck`),this.head=s(`head`),this.shL=s(`shL`),this.shR=s(`shR`),this.elL=s(`elL`),this.elR=s(`elR`),this.hipL=s(`hipL`),this.hipR=s(`hipR`),this.kneeL=s(`kneeL`),this.kneeR=s(`kneeR`),this.root.updateMatrixWorld(!0);let c=new nc(this.bones),l=n6(),u=s6(a.skin),d={skin:u,garment:l.garment,shoes:l.garment,feet:u,bare:u,hat:l.garment,hair:l.hair,eye:l.eye,metal:l.metal,strands:l.strands},f=new ft(new j(0,.9,-.3),2.1);for(let e of rS){let t=a.geos[e];if(!t)continue;let r=new hs(t,d[e]);r.name=e,r.castShadow=e!==`eye`&&e!==`metal`&&e!==`strands`,r.receiveShadow=!0,r.boundingSphere=f.clone(),r.raycast=()=>{},(e===`feet`||e===`bare`)&&(r.visible=!1),e===`strands`&&n&&(r.visible=!1),this.root.add(r),r.bind(c),this.meshes.push(r)}this.bareMat=new cf({color:e.skin,roughness:.6,side:2}),this.censor=eC(e.skin),this.censor.position.set(0,.02,.05),this.censor.visible=!1,this.censor.raycast=()=>{},this.spine.add(this.censor),this.female=e.sex===`female`&&t!==`child`,this.chestCensor=eC(e.skin),this.chestCensor.scale.set(.78,.36,1),this.chestCensor.position.set(0,.29,.09),this.chestCensor.visible=!1,this.chestCensor.raycast=()=>{},this.spine.add(this.chestCensor);let p=(e,t,n,r,i)=>{let a=new N(t,m9);a.scale.set(n,r>0?(r+2*n)/3:n,n),a.position.y=i,e.add(a)};p(this.head,h9,.14,0,.13),p(this.spine,g9,.19,.36,.26),p(this.hipL,g9,.09,.4,-.22),p(this.hipR,g9,.09,.4,-.22),p(this.kneeL,g9,.07,.4,-.22),p(this.kneeR,g9,.07,.4,-.22),this.head.add(this.headAnchor),this.headAnchor.position.y=.4,this.bones[Y.wrR].add(this.handR),this.handR.position.set(0,-.055000000000000104,.04),this.bones[Y.wrL].add(this.handL),this.handL.position.copy(this.handR.position),this.root.scale.setScalar(i.height*p5[t]),this.head.scale.setScalar(1.06*m5[t]),this.buildProps(),this.root.addEventListener(`removed`,()=>this.dispose())}socket(e){return e===`handR`?this.handR:e===`handL`?this.handL:this.bones[Y[e]]}faceWorld(e){return this.infant?this.infant.inner.faceWorld(e):(this.root.updateMatrixWorld(!0),this.head.localToWorld(e.set(0,.12,.04)))}setBare(e,t,n,r=!1){if(this.censor&&this.bareMat){if(e!==this.bare){this.bare=e,n6();for(let t of this.meshes)(t.name===`metal`||t.name===`shoes`||t.name===`garment`)&&(t.visible=!e),(t.name===`feet`||t.name===`bare`)&&(t.visible=e)}this.censor.visible=e&&!r||t,(e||t)&&(this.censor.scale.set(t?1.75:.62,t?2.6:.48,1),this.censor.position.set(0,t?-.32:-.17,t?.05:.07),_S.get(this.censor).value=n),this.chestCensor&&(this.chestCensor.visible=e&&!r&&this.female,this.chestCensor.visible&&(_S.get(this.chestCensor).value=n))}}setDistance(e,t){if(!this.look||this.infant)return!1;let n=this.far?e>14:e>17;if(n===this.far)return!1;let r=!1;if(n&&!this.farGeos){if(!t)return!1;let e=oS(this.look,this.stage,2);this.farKey=e.key,this.farGeos=e.geos,r=!0}if(!n&&!this.cacheKey){if(!t)return!1;let e=oS(this.look,this.stage,1);this.cacheKey=e.key,this.fullGeos=e.geos,r=!0}this.far=n;for(let e of this.meshes){let t=e.name,r=n?this.farGeos?.[t]:this.fullGeos[t];r&&(e.geometry=r),t===`strands`&&(e.visible=!n)}return r}shed(){this.far&&this.cacheKey&&(lS(this.cacheKey),this.cacheKey=``,this.fullGeos={})}dispose(){this.bareMat?.dispose(),this.chestCensor&&(this.chestCensor.geometry.dispose(),this.chestCensor.material.dispose()),this.censor&&(this.censor.geometry.dispose(),this.censor.material.dispose());for(let e of this.meshes)e.skeleton.dispose();this.cacheKey&&lS(this.cacheKey),this.cacheKey=``,this.farKey&&lS(this.farKey),this.farKey=``,this.shadow.geometry&&this.shadow.geometry.dispose(),this.shadow.material.dispose(),this.infant&&(this.infant.swaddle.geometry.dispose(),this.infant.hood.geometry.dispose(),this.infant.inner.dispose())}hangLine(t,n,r){if(!t){this.fishLine&&(this.fishLine.visible=!1);return}if(!this.fishLine){let e=new as,t=new N(new eu(.003,.003,1,4).translate(0,-.5,0),ah(`#d8d0bc`,{rough:.6}));t.name=`line`;let n=new N(new of(.035,10,8),ah(`#c0442c`,{rough:.5}));n.name=`float`,e.add(t,n),e.traverse(e=>e.userData.keep=!0),this.root.add(e),this.fishLine=e}this.root.updateMatrixWorld(!0);let i=this.rodTip.getWorldPosition(e._v);this.root.worldToLocal(i);let a=-r+Math.sin(n*1.7)*.015,o=Math.max(.05,i.y-a),s=this.fishLine;s.visible=!0,s.position.copy(i),s.getObjectByName(`line`).scale.y=o,s.getObjectByName(`float`).position.y=-o}buildProps(){let e=new as,t=new N(new of(.08,20,10,0,Math.PI*2,Math.PI/2,Math.PI/2),ah(rh.lightOak,{detail:`wood`}));t.rotation.x=Math.PI,e.add(t);let n=new N(new _l(.072,20),ah(`#8a5b2a`));n.rotation.x=-Math.PI/2,n.position.y=-.005,e.add(n),e.position.set(.1,.012,-.04),e.rotation.z=Math.PI/2;let r=new as,i=new N(new eu(.038,.032,.1,16,1,!0),ah(rh.lightOak,{detail:`wood`}));i.material.side=2,r.add(i);let a=new N(new eu(.034,.036,.012,16),ah(rh.lightOak,{detail:`wood`}));a.position.y=-.05,r.add(a);let o=new N(new _l(.034,16),ah(`#5a3517`,{rough:.3}));o.rotation.x=-Math.PI/2,o.position.y=.032,r.add(o);let s=new N(new sf(.0375,.003,4,20),ah(`#3a3a3a`,{metal:.5}));s.rotation.x=Math.PI/2,s.position.y=.04,r.add(s),r.position.copy(n7);let c=new N(new of(.06,16,12),ah(rh.bread,{rough:.8}));c.scale.set(1.3,.8,1);let l=new as;l.add(new N(new fo(.16,.035,.22),ah(`#6a2a2a`,{detail:`leather`})));let u=new N(new fo(.15,.028,.2),ah(`#e8dcc0`));u.position.set(.004,0,0),l.add(u),l.position.set(-.1,0,.05),l.rotation.set(-.9,0,.1);let d=new N(new eu(.15,.11,.18,20),ah(rh.ceramic,{detail:`ceramic`}));d.position.set(-.12,-.05,.1);let f=new as,p=[[0,-.17],[.07,-.155],[.115,-.11],[.13,-.05],[.122,.02],[.095,.08],[.055,.125],[.03,.15]],m=new N(new hl(p.map(([e,t])=>new y(e,t)),18,Math.PI/2,Math.PI),ah(`#9a6230`,{rough:.45,detail:`wood`}));m.scale.set(1,1,.5),f.add(m);let h=new nu;h.moveTo(0,p[0][1]);for(let[e,t]of p)h.lineTo(e,t);for(let[e,t]of[...p].reverse())h.lineTo(-e,t);let g=new N(new rf(h,6),ah(`#d8b27a`,{rough:.55,detail:`wood`}));g.position.z=.001,f.add(g);let _=new N(new nf(.012,.03,20),ah(`#3a2414`,{rough:.8}));_.position.set(0,.02,.003),f.add(_);let v=new N(new fo(.07,.008,.008),ah(rh.darkOak));v.position.set(0,-.09,.005),f.add(v);let b=new N(new fo(.038,.24,.02),ah(rh.darkOak,{detail:`wood`}));b.position.set(0,.26,.004),f.add(b);let x=new N(new fo(.03,.1,.018),ah(rh.darkOak,{detail:`wood`}));x.position.set(0,.41,-.02),x.rotation.x=-1.1,f.add(x),f.position.set(-.05,.13,.19),f.rotation.set(-.25,.1,-.9);let S=new as,C=ah(`#b9bec4`,{rough:.28,metal:.85}),w=new N(new fo(.042,.74,.007),C);w.position.y=.45,S.add(w);let T=new N(new fo(.012,.5,.0076),ah(`#8e949b`,{rough:.3,metal:.85}));T.position.y=.36,S.add(T);let E=new N(new tu(.03,.07,4),C);E.scale.set(.7,1,.17),E.rotation.y=Math.PI/4,E.position.y=.855,S.add(E);let D=new N(new fo(.2,.018,.022),ah(`#7a7f86`,{rough:.4,metal:.8}));D.position.y=.075,S.add(D);let O=new N(new eu(.014,.016,.13,8),ah(`#3a2418`,{rough:.8,detail:`leather`}));S.add(O);let k=new N(new eu(.026,.026,.018,12),ah(`#7a7f86`,{rough:.4,metal:.8}));k.rotation.z=Math.PI/2,k.position.y=-.078,S.add(k),S.position.set(.01,-.035,.035),S.rotation.set(2.25,0,0);let A=new as,ee=new N(new eu(.006,.016,2,8),ah(`#8a6a42`,{rough:.7,detail:`wood`}));ee.position.y=.8,A.add(ee);let te=new N(new eu(.021,.021,.3,10),ah(`#4a3020`,{rough:.9,detail:`leather`}));te.position.y=-.05,A.add(te);let ne=new N(new sf(.035,.012,6,14),ah(rh.darkOak,{detail:`wood`}));ne.position.set(.03,.12,0),ne.rotation.y=Math.PI/2,A.add(ne);let re=new N(new sf(.008,.002,4,8),ah(`#3a3a3a`,{metal:.6}));re.position.y=1.78,A.add(re),this.rodTip.position.y=1.8,A.add(this.rodTip),A.position.set(0,-.03,.03),A.rotation.set(2.25,0,0);let ie=f5();ie.position.set(-.19,.3,.06),ie.rotation.set(-.04,.2,0),this.buildOpenBook(ah);for(let[t,n]of[[`bowl`,e],[`bread`,c],[`book`,l],[`pot`,d],[`lute`,f],[`rod`,A],[`lance`,ie],[`cup`,r],[`sword`,S]])n.visible=!1,n.traverse(e=>{e.castShadow=!0,e.userData.keep=!0}),(t===`lute`||t===`lance`?this.spine:this.handR).add(n),this.props.set(t,n)}buildOpenBook(e){let t=this.openBook,n=e(`#6a2a2a`,{detail:`leather`}),r=e(`#ece0c4`),i=e(`#5b4a3a`);for(let e of[-1,1]){let a=new as;a.rotation.y=-e*.2;let o=new N(new fo(.13,.2,.005),n);o.position.set(e*.13/2,.1,-.004);let s=new N(new fo(.122,.19,.012),r);s.position.set(e*.063,.1,.005),a.add(o,s);for(let t=0;t<9;t++){let n=new N(new fo(.13*(t%4==3?.42:.68),.0035,6e-4),i);n.position.set(e*.065-(t%4==3?e*.13*.13:0),.2*(.84-t*.085),.0115),a.add(n)}t.add(a)}let a=new N(new fo(.11800000000000001,.188,.0012),r);a.position.set(.059000000000000004,.1,.012),this.leaf.add(a),this.leaf.visible=!1,t.add(this.leaf),t.visible=!1,t.traverse(e=>{e.castShadow=!0,e.userData.keep=!0}),this.spine.add(t)}bookGrip(e,t){let n=this.bookGrips.get(e);if(n)return n;let r={...this.pose},i=this.pose;Object.assign(i,t);let a={posture:e,tucked:!1,lieHeight:0};this.apply(a),this.root.updateMatrixWorld(!0);let o=this.head.localToWorld(new j(0,.12,.06)),s=new rn().copy(this.root.matrixWorld).invert(),c=o.clone().applyMatrix4(s),l=new j(0,c.y-.37,c.z+.28),u=new j(0,.78,-.62).normalize(),d=new j(0,.62,.78).normalize(),f=new j().crossVectors(d,u),p=new le().setFromRotationMatrix(new rn().makeBasis(f,d,u)),m=new rn().copy(this.spine.matrixWorld),h=new rn().copy(m).invert().multiply(this.root.matrixWorld),g=new rn().compose(l.clone().sub(new j(0,.1,0).applyQuaternion(p)),p,new j(1,1,1)),_=new rn().multiplyMatrices(h,g),v=new j,y=new le,b=new j;_.decompose(v,y,b),this.openBook.position.copy(v),this.openBook.quaternion.copy(y),this.openBook.scale.setScalar(1/b.x),this.openBook.updateWorldMatrix(!0,!0);let x=e=>new j(e*Math.cos(.2)*.11800000000000001,.064,Math.sin(.2)*.13-.004),S=new j,C=new j,w=[[-2.6,.2],[-.8,.8],[-.9,.5],[-2.6,-.1],[-1.7,1.7],[-.7,.7]],T=(e,t,n)=>{let r=e===`L`?this.handL:this.handR,o=e===`L`?n7.clone().setX(-n7.x):n7,s=e===`L`?[`shLx`,`shLy`,`shLz`,`elL`,`twistL`,`wristL`]:[`shRx`,`shRy`,`shRz`,`elR`,`twistR`,`wristR`],c=e=>(s.forEach((t,n)=>i[t]=e[n]),this.apply(a),r.updateWorldMatrix(!0,!1),this.openBook.updateWorldMatrix(!0,!1),r.localToWorld(S.copy(o)).distanceTo(this.openBook.localToWorld(C.copy(t)))+Math.abs(e[1])*.004+Math.abs(e[2])*.004),l=n.slice(),u=c(l);for(let e of[.4,.2,.1,.05,.025,.012,.006])for(let t=!0,n=0;t&&n<40;n++){t=!1;for(let n=0;n<6;n++)for(let r of[-1,1]){let i=l.slice();i[n]=Math.max(w[n][0],Math.min(w[n][1],i[n]+r*e));let a=c(i);a<u-1e-6&&(u=a,l=i,t=!0)}}return c(l),{angles:l,miss:u}},E=T(`L`,x(-1),[-.8,0,-.2,-1.4,0,.1]),D=T(`R`,x(1),[-.8,0,-.2,-1.4,0,.1]),O=T(`R`,new j(Math.cos(.2)*.13*.45,.164,.03),D.angles),k={pos:v.clone(),quat:y.clone(),scale:1/b.x,L:E.angles,R:D.angles,turn:O.angles,miss:Math.max(E.miss,D.miss)};return Object.assign(this.pose,r),this.apply(a),this.bookGrips.set(e,k),k}buildInfant(t){let n=`#`+new mi(t.tunic).lerp(new mi(`#f3ead8`),.72).getHexString(),r={...t,faceWidth:1,faceLength:0,jaw:0,jawAngle:0,chin:0,chinWidth:.6,cheekbones:0,cheekboneHeight:.3,cheekFullness:1,forehead:1,nose:0,noseWidth:.45,noseBridge:0,noseTip:.9,eyeSize:.62,eyeSpacing:.6,eyeShape:.8,browShape:.5,mouthWidth:.15,lipFullness:.8,upperLip:.55,mouthCorners:.6,hairStyle:`shaved`,hair:`#`+new mi(t.hair).lerp(new mi(t.skin),.55).getHexString(),headwear:`none`,beard:!1,beardStyle:`none`,freckles:!1,scar:!1,cloak:null,height:1,build:.6,tunic:n,trim:n,accent:n,legs:n},i=new e(r,`child`);i.root.scale.multiplyScalar(.62),i.head.scale.multiplyScalar(1.22),i.head.position.multiplyScalar(.45),i.root.updateMatrixWorld(!0);let a=i.body.matrixWorld.clone().invert(),o=e=>i.bones[Y[e]].getWorldPosition(new j).applyMatrix4(a),s=o(`neck`),c=o(`shL`),l=o(`hipL`),u=o(`anL`),d=s.y+.005,f=u.y+.24,p=Math.abs(c.x)+.08,m=Math.abs(l.x)+.16,h=(s.z+l.z)/2+.02,g=_v(t),_=J(g.tunic,K(`#f3ead8`),.72),v=J(g.tunic,K(`#f3ead8`),.45),y=()=>[0,1],b=new _h,x=e=>{let t=Math.sin(Math.min(1,e/.16)*Math.PI/2)**.7,n=m*(.78+.22*Math.sin(Math.min(1,e/.55)*Math.PI/2))+(p-m)*Math.max(0,(e-.55)/.3),r=e>.9?Math.cos((e-.9)/.1*Math.PI/2)**.4:1;return Math.max(.05,n*(.18+.82*t)*(.3+.7*r))};R(b,{us:B(36),vs:z(0,1,30),wrapU:!0,at:(e,t,n)=>{let r=Math.max(0,Math.cos(e)),i=Math.max(0,-Math.cos(e)),a=f+(d-f)*t+(.035*i-.075*r*r)*t**8,o=Math.max(0,Math.cos(e-.6+t*1.4))**6*.012,s=x(t)*(1+.018*Math.sin(e*5+t*9))+o;return n.set(Math.sin(e)*s,a,h+Math.cos(e)*s*.82)},paint:(e,t)=>{let n=Math.max(0,Math.cos(e-.6+t*1.4))**6;return{c:q(_,.93+.07*Math.sin(e*5+t*9)-.06*n),kind:L.wool}},weights:y}),R(b,{us:z(0,1,24),vs:z(0,Math.PI*2,6),at:(e,t,n)=>{let r=.12+e*.8,i=.6-r*1.4,a=f+(d-f)*r,o=x(r)+.012+Math.cos(t)*.006;return n.set(Math.sin(i)*o,a+Math.sin(t)*.006,h+Math.cos(i)*o*.82)},paint:()=>({c:v,kind:L.wool}),weights:y});let S=b.toGeometry(!0);S.deleteAttribute(`skinIndex`),S.deleteAttribute(`skinWeight`);let C=n6(),w=new N(S,C.garment);w.castShadow=!0,i.body.add(w);let T=new _h,E=new j(0,.108,-.014),D=(e,t,n,r)=>{let i=Math.sin(e)*Math.sin(t),a=Math.sin(e)*Math.cos(t),o=Math.cos(e),s=o<0?1+.12*-o:1;return r.set(E.x+i*n*1.04,E.y+a*n*(a<0?1.18:1.1)*s,E.z+o*n*1.06*s)};R(T,{us:B(36),vs:z(1.05,Math.PI,16),wrapU:!0,at:(e,t,n)=>D(t,e,.134*(1+.02*Math.sin(e*6+t*4)),n),paint:(e,t)=>({c:q(_,.94+.06*Math.sin(e*6+t*4)),kind:L.wool}),weights:y}),R(T,{us:B(36),vs:z(0,Math.PI*2,8),wrapU:!0,at:(e,t,n)=>D(1.05+.08*Math.sin(t),e,.14400000000000002+.01*Math.cos(t),n),paint:()=>({c:q(v,1.02),kind:L.wool}),weights:y});let O=T.toGeometry(!0);O.deleteAttribute(`skinIndex`),O.deleteAttribute(`skinWeight`);let k=new N(O,C.garment);k.castShadow=!0,i.head.add(k);let A=new as;A.add(i.root),A.add(this.headAnchor),this.headAnchor.position.set(0,.3,.16),this.root.add(A),this.infant={group:A,inner:i,swaddle:w,hood:k}}animateInfant(e,t,n){let r=this.infant,i=!e.posing;r.inner.animate({...e,posture:i?`lie`:`stand`,activity:e.activity===`sleep`?`sleep`:`idle`,carrying:null,moving:!1,running:!1,tucked:!0,lookTurn:void 0},t,n);for(let e of[`shL`,`shR`])r.inner.bones[Y[e]].scale.setScalar(.001);r.group.position.z=i?.05:0,r.swaddle.scale.set(1+Math.sin(t*(e.activity===`sleep`?1.6:2.6))*.02,1,1),this.root.visible=e.posture!==`hidden`}attach(e,t){(e===`head`?this.head:this.spine).add(t)}setLance(e){let t=this.props.get(`lance`);t&&(e.position.copy(t.position),e.rotation.copy(t.rotation),e.visible=!1,e.traverse(e=>{e.castShadow=!0,e.userData.keep=!0}),t.parent?.add(e),t.removeFromParent(),this.props.set(`lance`,e))}lastPosture;postureEase=0;cloakVel=0;cloakNeed=0;cloakLowVel=0;cloakSwayVel=0;cloakLowSwayVel=0;animate(e,t,n){if(this.handClock=t,this.infant)return this.animateInfant(e,t,n);let r=e.moving&&e.posture===`stand`&&!e.riding,i=gS.evaluate({state:e,time:t,seed:this.seed,walking:r});if(e.lookTurn!==void 0&&!r&&e.posture!==`lie`){let n=Math.max(-1.1,Math.min(1.1,e.lookTurn));if(i.neckTurn+=n*.8,this.eyeTurn=(e.lookTurn-n*.8)*.9,e.activity===`idle`||e.activity===`watch`){let e=Math.sin(t*1.9+this.seed);i.neck+=Math.max(0,e-.75)*.5}}else this.eyeTurn=0;if(e.riding||e.mounting!==void 0&&e.mounting<1)Object.assign(i,{gripL:.85,gripR:.85});else{if(o7(i,r?`idle`:e.activity,e.carrying,t,this.seed),e.carrying&&i7[e.carrying]&&!r&&(e.activity===`eat`||e.activity===`drink`)){let n=e.activity===`eat`?m7(t+this.seed).lift:h7(t+this.seed).lift;if(n>0){let t=this.reachFor(e.carrying,!0),r=this.reachFor(e.carrying),a=Math.min(1,n*2),o=Math.max(0,n*2-1);for(let e of[`shRx`,`shRy`,`shRz`,`elR`,`twistR`,`wristR`]){let n=i[e]+(t[e]-i[e])*a;i[e]=n+(r[e]-n)*o}}}if(!r&&e.activity===`read`&&e.carrying===`book`&&e.posture!==`lie`){let n=this.bookGrip(e.posture,i),r=r7(t+this.seed*3);[`shLx`,`shLy`,`shLz`,`elL`,`twistL`,`wristL`].forEach((e,t)=>i[e]=n.L[t]),[`shRx`,`shRy`,`shRz`,`elR`,`twistR`,`wristR`].forEach((e,t)=>i[e]=n.R[t]+(n.turn[t]-n.R[t])*r.reach),i.gripL=.62,i.gripR=.62-.3*r.reach,this.reading={grip:n,leaf:r.leaf}}else this.reading=null;r&&(i.gripL=.38,e.carrying||(i.gripR=.38),i.wristL=i.wristR=.14)}if(e.activity!==this.lastActivity){this.lastActivity===`talk`&&(this.talkEnded=t);let n=t-this.talkEnded>30;e.activity===`talk`&&this.lastActivity!==void 0&&n&&!r&&e.posture===`stand`&&!e.carrying&&(this.waveAt=t),this.lastActivity=e.activity}if(this.waveAt!==null){let n=t-this.waveAt;if(n<0||n>1.9||e.activity!==`talk`||r)this.waveAt=null;else{let e=Math.min(1,n/.25)*Math.min(1,(1.9-n)/.5);fS.sample(Math.min(n,fS.length),i,e)}}this.stage===`elder`&&(i.spine+=.1,i.neck+=.06),e.posture!==this.lastPosture&&(this.postureEase=this.lastPosture===void 0?0:.8,this.lastPosture=e.posture),this.postureEase=Math.max(0,this.postureEase-n),e.overlay?.(i,t),im(this.pose,i,h5,am(e.overlayRate??(r?22:this.postureEase>0?5:9),n)),this.apply(e),this.animateFace(e,t,n),this.setBare(e.activity===`bathe`||e.activity===`woohoo`,e.activity===`dress`,t,!!e.tucked);for(let[t,n]of this.props)n.visible=e.carrying===t&&!(t===`book`&&this.reading);let a=this.reading;this.openBook.visible=!!a,a&&(this.openBook.position.copy(a.grip.pos),this.openBook.quaternion.copy(a.grip.quat),this.openBook.scale.setScalar(a.grip.scale),this.leaf.visible=a.leaf>0&&a.leaf<1,this.leaf.rotation.y=-.2-(Math.PI-.4)*a.leaf),this.hangLine(e.carrying===`rod`,t,e.waterBelow??.3),this.root.visible=e.posture!==`hidden`,this.shadow.visible=e.posture!==`lie`&&!e.riding;let o=e.pregnancy??0,s=o>.3?Math.min(1,(o-.3)/.7):0,c=this.bones[Y.belly];c.scale.set(1+s*.45,1+s*.3,1+s*1.25),c.position.z=this.rest[Y.belly].z+s*.02;let l=this.bones[Y.cloak],u=r?(e.running?.32:.12)+Math.sin(e.distanceWalked*8.8)*.03:Math.sin(t*1.1+this.seed)*.012,d=e.posture===`sit`&&!e.riding,f=d&&!!e.seatBack;this.cloakNeed=Math.max(u9(this.pose),this.cloakNeed-n*.5);let{top:p,low:m}=d9(Math.max(u,this.cloakNeed,d?.12:0),this.pose.spine,f),h=this.bones[Y.cloakLow],g=e.distanceWalked*4.4,_=Math.max(0,this.pose.hipL,this.pose.hipR),b=r?(e.running?.2:.08)+.045*(1+Math.sin(g*2-.9))+_*.3:.01+Math.sin(t*.9+this.seed)*.008,x=r?Math.sin(g)*(e.running?.05:.03):0;if(n>0){let e=Math.min(n,.05);this.cloakVel+=((p-l.rotation.x)*70-this.cloakVel*11)*e,l.rotation.x+=this.cloakVel*e,this.cloakLowVel+=((b+m-h.rotation.x)*38-this.cloakLowVel*6.5)*e,h.rotation.x=Math.max(-.01+m,h.rotation.x+this.cloakLowVel*e),this.cloakSwayVel+=((x-l.rotation.z)*45-this.cloakSwayVel*8)*e,l.rotation.z+=this.cloakSwayVel*e,this.cloakLowSwayVel+=((x*1.4-h.rotation.z)*26-this.cloakLowSwayVel*5)*e,h.rotation.z+=this.cloakLowSwayVel*e}l.position.z+=(this.rest[Y.cloak].z+(f?-.08:0)-l.position.z)*Math.min(1,n*6),l.scale.x+=((f?.74:1)-l.scale.x)*Math.min(1,n*6),l.scale.y=this.squash();for(let[i,a]of[`hairBack`,`hairL`,`hairR`].entries()){let o=this.bones[Y[a]],s=o.userData.hairVelocity??=new y,c=r?Math.sin(e.distanceWalked*7+i)*.025-(e.running?.045:.01):0,l=r?Math.sin(e.distanceWalked*5+i*1.4)*.025:Math.sin(t*.8+i)*.004,u=Math.min(n,.1);for(;u>0;){let e=Math.min(u,1/60);s.x+=((c-o.rotation.x)*48-s.x*13)*e,s.y+=((l-o.rotation.z)*48-s.y*13)*e,o.rotation.x=v.clamp(o.rotation.x+s.x*e,-.065,.04),o.rotation.z=v.clamp(o.rotation.z+s.y*e,-.04,.04),u-=e}}}squash(){let e=.92-this.pose.pelvisY;return Math.max(.4,Math.min(1,1-e*1.12))}animateFace(e,t,n){let r=nS(e,t,this.seed),i=Math.floor((t+this.seed)/2.3),a=Math.sin(i*12.9898+this.seed)*43758.5453,o=Math.sin(i*78.233+this.seed)*12345.678,s=e.posing?0:e.engaged||e.activity!==`idle`?.18:1;if(r.lookX+=(a-Math.floor(a)-.5)*.35*s+Math.max(-.5,Math.min(.5,this.eyeTurn)),r.lookY+=(o-Math.floor(o)-.5)*.12*s,i!==this.lastBeat){this.lastBeat=i;let e=Math.sin(i*39.3+this.seed*7)*9631.17,t=e-Math.floor(e);t<.35&&this.blinkT<0&&(this.nextBlink=.04),t<.08&&(this.doubleBlink=!0)}let c=1-Math.exp(-n*10),l=this.face;for(let e of Object.keys(l))l[e]+=(r[e]-l[e])*c;this.nextBlink-=n,this.nextBlink<=0&&(this.blinkT=0,this.nextBlink=2.2+Math.random()*4);let u=l.lid*(1-Math.max(0,l.smile-.25)*.14);if(this.blinkT>=0){this.blinkT+=n;let e=this.blinkT/.16;e>=1?(this.blinkT=-1,this.doubleBlink&&(this.doubleBlink=!1,this.nextBlink=.09)):u=Math.min(u,Math.abs(e-.5)*2)}let d=e=>this.bones[Y[e]],f=e=>this.rest[Y[e]],p=Math.max(-.14,Math.min(1.02,(1-u)*.98));d(`lids`).rotation.x=p*hy[3],d(`lidsM`).rotation.x=p*hy[2],d(`lidsE`).rotation.x=p*hy[1],d(`jaw`).rotation.x=l.jaw*.17;let m=l.smile,h=Math.max(0,m)*.0042-Math.max(0,-m)*.0012-l.pucker*.006,g=m>0?m*.0078:m*.0085;for(let[e,t]of[[`mouthL`,1],[`mouthR`,-1]]){let n=f(e);d(e).position.set(n.x+t*h,n.y+this.cornersUp+g-l.jaw*.002,n.z-Math.abs(m)*.003+l.pucker*.004)}for(let[e,t]of[[`browL`,1],[`browR`,-1]]){let n=f(e),r=t===1?l.asym:-l.asym*.3;d(e).position.set(n.x,n.y+l.brow*.006+l.inner*.0018+r*.005,n.z),d(e).rotation.z=-t*l.inner*.3}for(let e of[`eyeL`,`eyeR`])d(e).rotation.set(l.lookY*.5,l.lookX*.6+this.pose.neckTurn*-.15,0)}reach=/* @__PURE__ */ new Map;static WAY=new j(0,-.13,.17);reachFor(t,n=!1){let r=n?`${t}:way`:t,i=this.reach.get(r);if(i)return i;let a=i7[t],o=n?{...a,offset:a.offset.clone().add(e.WAY),axis:a.axis?new j(0,1,-.25).normalize():void 0}:a,s=this.props.get(t),c={...this.pose},l=this.pose;Object.assign(l,g5(),{spine:o.spine,neck:o.neck}),o7(l,`eat`,t,0,0);let u=this.rest[Y.mouthL].clone().add(this.rest[Y.mouthR]).multiplyScalar(.5).add(o.offset),d={posture:`sit`,tucked:!1,lieHeight:0},f=new j,p=new j,m=new j,h=new j,g=new le,_=[[-2.6,.2],[-.8,.8],[-.9,.5],[-2.6,-.1],[-1.7,1.7],[-.7,.7]],v=e=>o.axis?(m.set(0,1,0).applyQuaternion(s.getWorldQuaternion(g)),h.copy(o.axis).applyQuaternion(this.head.getWorldQuaternion(g)),(1-m.dot(h))*.06+(e.length,0)):0,y=()=>s.localToWorld(f.copy(o.at)).distanceTo(this.head.localToWorld(p.copy(u))),b=e=>([l.shRx,l.shRy,l.shRz,l.elR,l.twistR,l.wristR]=e,this.apply(d),s.updateWorldMatrix(!0,!1),this.head.updateWorldMatrix(!0,!1),y()+v(e)),x=[-1.25,0,-.15,-2,l.twistR,l.wristR],S=b(x);for(let e of[.4,.2,.1,.05,.025,.012,.006])for(let t=!0,n=0;t&&n<40;n++){t=!1;for(let n=0;n<(o.axis?6:4);n++)for(let r of[-1,1]){let i=x.slice();i[n]=Math.max(_[n][0],Math.min(_[n][1],i[n]+r*e));let a=b(i);a<S-1e-6&&(S=a,x=i,t=!0)}}b(x);let C=y();Object.assign(this.pose,c),this.apply(d);let w={shRx:x[0],shRy:x[1],shRz:x[2],elR:x[3],twistR:x[4],wristR:x[5],miss:C};return this.reach.set(r,w),w}seatDrop(){return this.root.updateMatrixWorld(!0),(this.pelvis.getWorldPosition(new j).y-this.root.getWorldPosition(new j).y)*.86}apply(e){let t=this.pose;this.pelvis.position.y=t.pelvisY,this.spine.rotation.set(t.spine,t.spineTwist,0),this.neck.rotation.set(t.neck*.6,t.neckTurn*.5,0),this.head.rotation.set(t.neck*.4,t.neckTurn*.5,0);let n=this.look?.cloak?.4:1;this.shL.rotation.set(t.shLx>0?t.shLx*n:t.shLx,t.shLy,t.shLz),this.shR.rotation.set(t.shRx>0?t.shRx*n:t.shRx,t.shRy,-t.shRz),this.elL.rotation.set(t.elL,-t.twistL*.7,0),this.elR.rotation.set(t.elR,t.twistR*.7,0),this.hipL.rotation.set(t.hipL,0,t.hipLz),this.hipR.rotation.set(t.hipR,0,-t.hipRz),this.kneeL.rotation.x=t.kneeL;let r=this.bones;r[Y.elMidL].rotation.set(t.elL*.5,-t.twistL*.35,0),r[Y.elMidR].rotation.set(t.elR*.5,t.twistR*.35,0),r[Y.kneeMidL].rotation.x=t.kneeL*.5,r[Y.kneeMidR].rotation.x=t.kneeR*.5,this.kneeR.rotation.x=t.kneeR;for(let[n,r,i,a]of[[Y.anL,t.hipL,t.kneeL,t.ankleL],[Y.anR,t.hipR,t.kneeR,t.ankleR]]){let o=-(r+i),s=+(e.posture===`kneel`),c=t.lie,l=(o+a)*(1-s)+1.35*s;this.bones[n].rotation.x=l*(1-c)+.5*c}let i=this.handClock;for(let[e,n,r,a]of[[1,t.gripL,t.wristL,-t.twistL],[-1,t.gripR,t.wristR,t.twistR]]){let t=e===1?`L`:`R`,o=e=>this.bones[Y[`${e}${t}`]];o(`wr`).rotation.set(0,a*.3,-e*r);let s=Math.max(0,-n);for(let t=0;t<4;t++){let r=`imrp`[t],a=.035*Math.sin(i*(.5+t*.13)+this.seed*(t+1.7)+e),c=n*t7[t]+a+(n>0?.04*t:0),l=o(`f${r}`),u=o(`f${r}2`);l.rotation.set(-(1.5-t)*s*.16,0,-e*c*.95),u.rotation.z=-e*Math.max(-.12,c)*1.2}o(`th`).rotation.set(Math.max(0,n)*.5-s*.25,0,-e*n*.3),o(`th2`).rotation.z=-e*Math.max(0,n)*.55}let a=this.bones,o=this.squash(),s=tS(.72,.84,t.pelvisY)*(1-t.lie),c=e=>e+(e<0?.14*tS(0,.45,-e)*(1-tS(.75,1.1,-e))*s:0),l=c(t.hipL),u=c(t.hipR),d=(e,t)=>t+(Math.min(t,Math.max(0,-e)+.06)-t)*s,f=d(l,t.kneeL),p=d(u,t.kneeR);a[Y.skFL].rotation.set(l,0,t.hipLz),a[Y.skFR].rotation.set(u,0,-t.hipRz);let m=this.look?.cloak?.3:1;a[Y.skBL].rotation.x=t.hipL>0?t.hipL*m:t.hipL*.25,a[Y.skBR].rotation.x=t.hipR>0?t.hipR*m:t.hipR*.25,a[Y.skBL].scale.y=o,a[Y.skBR].scale.y=o;let h=Math.max(0,Math.min(1,-t.hipL-.5)),g=Math.max(0,Math.min(1,-t.hipR-.5)),_=t.lie,v=1-.45*_,y=1-.3*_;a[Y.skFL].scale.z=(1-.55*h)*v,a[Y.skFR].scale.z=(1-.55*g)*v,a[Y.skBL].scale.z=v,a[Y.skBR].scale.z=v;let b=Math.max(h,g)*(1-_);for(let e of[Y.skFL,Y.skFR,Y.skBL,Y.skBR])a[e].scale.x=y*(1-.32*b);a[Y.skKL].rotation.x=f*(1-.15*b),a[Y.skKR].rotation.x=p*(1-.15*b),a[Y.skFL].scale.y=1,a[Y.skFR].scale.y=1;let x=e.tucked?.001:1;if(this.hipL.scale.setScalar(x),this.hipR.scale.setScalar(x),e.tucked)for(let e of[Y.skFL,Y.skFR,Y.skBL,Y.skBR])a[e].scale.setScalar(x);this.body.rotation.set(-Math.PI/2*_,0,0),this.body.position.set(0,(e.lieHeight/this.root.scale.y+.1)*_,.88*_)}});let _S=/* @__PURE__ */ new WeakMap;function eC(e){let t=new es({uniforms:{uSkin:{value:new mi(e)},uTime:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 centre = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        vec2 size = vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz));
        centre.xy += position.xy * size;
        centre.z += 0.32;
        gl_Position = projectionMatrix * centre;
      }`,fragmentShader:`
      uniform vec3 uSkin;
      uniform float uTime;
      varying vec2 vUv;
      float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main() {
        vec2 cell = floor(vUv * vec2(7.0, 9.0));
        float t = floor(uTime * 6.0);
        float n = h(cell + t * 0.37);
        vec2 d = (vUv - 0.5) * vec2(1.0, 1.15);
        float edge = 1.0 - smoothstep(0.36, 0.5, length(d) + (h(cell + 3.0) - 0.5) * 0.08);
        vec3 c = uSkin * (0.78 + 0.34 * n);
        c = mix(c, vec3(0.92, 0.9, 0.86), 0.12 * h(cell * 1.7 + t));
        gl_FragColor = vec4(c, edge * 0.97);
      }`});tm(t,(e,n)=>{let r=new e.MeshBasicNodeMaterial({transparent:!0,depthWrite:!1});r.toneMapped=!1;let i=n.uniform(t.uniforms.uSkin.value),a=n.uniform(0).onRenderUpdate(()=>t.uniforms.uTime.value),o=n.modelViewMatrix.mul(n.vec4(0,0,0,1)),s=n.vec2(n.length(n.modelWorldMatrix.mul(n.vec4(1,0,0,0)).xyz),n.length(n.modelWorldMatrix.mul(n.vec4(0,1,0,0)).xyz));r.vertexNode=n.cameraProjectionMatrix.mul(n.vec4(o.xy.add(n.positionGeometry.xy.mul(s)),o.z.add(.32),o.w));let c=e=>n.fract(n.sin(n.dot(e,n.vec2(127.1,311.7))).mul(43758.5453)),l=n.uv(),u=n.floor(l.mul(n.vec2(7,9))),d=n.floor(a.mul(6)),f=c(u.add(d.mul(.37))),p=l.sub(.5).mul(n.vec2(1,1.15)),m=n.float(1).sub(n.smoothstep(.36,.5,n.length(p).add(c(u.add(3)).sub(.5).mul(.08)))),h=i.mul(f.mul(.34).add(.78));return h=n.mix(h,n.vec3(.92,.9,.86),c(u.mul(1.7).add(d)).mul(.12)),r.colorNode=n.vec4(n.sRGBTransferEOTF(h),m.mul(.97)),r});let n=new N(new ts(.46,.5),t);return _S.set(n,t.uniforms.uTime),n}typeof location>`u`||/[?&]keep\b/.test(location.search);let tC=na.toHalfFloat;function nC(e,t,n=!0){if(!(e instanceof Float32Array||t===`bone`&&e instanceof Uint16Array))return null;if(t===`bone`){for(let t=0;t<e.length;t++)if(e[t]>255)return null;return Uint8Array.from(e)}if(t===`way`){let t=n?32767:127,r=n?new Int16Array(e.length):new Int8Array(e.length);for(let n=0;n<e.length;n++)r[n]=Math.round(Math.max(-1,Math.min(1,e[n]))*t);return r}if(t===`tone`){let t=new Uint16Array(e.length);for(let n=0;n<e.length;n++)t[n]=tC(e[n]);return t}let r=new Uint16Array(e.length);for(let t=0;t<e.length;t++){if(e[t]>1||e[t]<0)return null;r[t]=Math.round(e[t]*65535)}return r}let rC={normal:`way`,color:`tone`,aCol2:`tone`,skinWeight:`part`,skinIndex:`bone`},iC=e=>({attributes:Object.fromEntries(Object.entries(e.attributes).map(([e,t])=>{let n=rC[e]&&nC(t.array,rC[e]);return[e,{array:n||t.array,size:t.itemSize,part:t.normalized||!!n&&(rC[e]===`way`||rC[e]===`part`),half:!!n&&rC[e]===`tone`}]})),index:e.index?.array??null}),aC=(e,t,n)=>e<t?t:e>n?n:e,oC=(e,t,n)=>e+(t-e)*n,sC=(e,t,n)=>{let r=aC((n-e)/(t-e||1e-9),0,1);return r*r*(3-2*r)};[.../* @__PURE__ */ new Set([`coif`,`hood`,`veil`,`wimple`,`mail_coif`,`kettle_hat`,`nasal_helm`,`head_scarf`])];let cC=(e,t)=>dC(e,t.key,t.ears,t.marks,t.grown),lC=[.02,.5],uC=/* @__PURE__ */ new WeakMap;function dC(e,t,n,r,i){let a=uC.get(e)?.get(t);if(a)return a;let o=fC(e,t);return n&&mC(o,n,i),r&&_C(o,r,n===`long`),o}function fC(e,t){let n=uC.get(e);if(!n){uC.set(e,n=/* @__PURE__ */ new Map);let t=n;e.addEventListener(`dispose`,()=>{for(let e of t.values())e.dispose();t.clear()})}let r=new ha;for(let[t,n]of Object.entries(e.attributes))r.setAttribute(t,n);return r.setIndex(e.index),r.boundingSphere=e.boundingSphere,r.boundingBox=e.boundingBox,n.set(t,r),r}function pC(e){let t=e.attributes.position,n=e.attributes.uv,r=[[],[]];for(let e=0;e<t.count;e++){let i=t.getY(e)-1.568,a=t.getX(e);i>.04&&i<.14&&Math.abs(a)>.055&&Math.abs(n.getX(e)-lC[0])<1e-5&&Math.abs(n.getY(e)-lC[1])<1e-5&&r[a>0?0:1].push(e)}return r.map(e=>{let t=[],n=[];for(let r of e)(n=n.length&&n[n.length-1]===r-1?n:[]).push(r),n.length>t.length&&(t=n);return t})}function mC(e,t,n){let r=e.attributes.position.clone(),i=e.attributes.normal.clone(),a=pC(e),o=/* @__PURE__ */ new Set,s=new j,c=new j;for(let[e,i]of a.entries()){if(!i.length)continue;let a=e?-1:1;c.set(0,0,0);for(let e of i)c.add(s.fromBufferAttribute(r,e));if(c.divideScalar(i.length),t===`small`){for(let e of i)s.fromBufferAttribute(r,e).sub(c).multiplyScalar(.6).add(c),s.x-=a*.003,r.setXYZ(e,s.x,s.y,s.z),o.add(e);continue}let l=new j(a*.4,.3,-.86).normalize(),u=new j(a,0,0),d=new j().crossVectors(l,u).normalize(),f=new j().crossVectors(d,l).normalize(),p=0;for(let e of i)p=Math.max(p,s.fromBufferAttribute(r,e).sub(c).dot(l));let m=.125*n;for(let e of i){s.fromBufferAttribute(r,e).sub(c);let t=s.dot(l),i=s.dot(d),a=s.dot(f),u=sC(-.35,1,t/p),h=u*u;s.copy(c).addScaledVector(l,t+h*m).addScaledVector(d,i*(1+.3*Math.sin(u*Math.PI)+.12*h)).addScaledVector(f,a*(1-.45*h)),s.y-=.07*h*h*n,r.setXYZ(e,s.x,s.y,s.z),o.add(e)}}let l=/* @__PURE__ */ new Map,u=e.index,d=new j,f=new j,p=new j;for(let e=0;e<u.count;e+=3){let t=[u.getX(e),u.getX(e+1),u.getX(e+2)];if(t.every(e=>o.has(e))){d.fromBufferAttribute(r,t[0]),f.fromBufferAttribute(r,t[1]).sub(d),p.fromBufferAttribute(r,t[2]).sub(d),f.cross(p);for(let e of t)l.set(e,(l.get(e)??new j).add(f))}}for(let[e,t]of l)t.lengthSq()>1e-20&&(t.normalize(),i.setXYZ(e,t.x,t.y,t.z));e.setAttribute(`position`,r),e.setAttribute(`normal`,i)}let hC=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function gC(e,t,n,r){let i=0,a=Math.floor(e/r),o=Math.floor(t/r),s=Math.floor(n/r);for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++){let d=a+c,f=o+l,p=s+u,m=r*(.2+.26*hC(d,f+9,p)),h=Math.hypot(e-(d+.25+.5*hC(d,f,p))*r,(t-(f+.25+.5*hC(f,p,d))*r)*.8,n-(p+.25+.5*hC(p,d,f))*r);i=Math.max(i,1-sC(m*.72,m,h))}return i}function _C(e,t,n){let r=e.attributes.position,i=e.attributes.color.clone(),a=new mi(t.colour),o=new mi,s=new Set(pC(e).flat());for(let e=0;e<r.count;e++){let c=r.getX(e),l=r.getY(e)-1.568,u=r.getZ(e),d=0;if(t.kind===`dapple`){let e=l>0&&u>0?sC(.03,.062,Math.abs(c))+sC(.155,.19,l):1;e>.01&&(d=gC(c,l,u,l>-.15?.019:.026)*Math.min(1,e)*.62)}else if(u>0&&l>.085&&(d=(1-sC(0,1,Math.abs(c)/oC(.012,.042,aC((l-.095)/.1,0,1))))**1.4*sC(.09,.15,l)*.34),n&&s.has(e)){let t=sC(-.07,-.125,u);o.fromBufferAttribute(i,e).multiplyScalar(1-t*.8),i.setXYZ(e,o.r,o.g,o.b)}d<=0||(o.fromBufferAttribute(i,e).lerp(a,d),i.setXYZ(e,o.r,o.g,o.b))}e.setAttribute(`color`,i)}new cf({vertexColors:!0,roughness:.58});let ew=self;ew.onmessage=e=>{let t=e.data,n=sS(t.look,t.stage,t.detail),r={key:t.key,parts:{},m:n.m,face:n.face,skin:n.skin,marks:null};for(let[e,t]of Object.entries(n.geos))t&&(r.parts[e]=iC(t));let i=n.geos.skin;if(i&&t.marks){let e=cC(i,t.marks),n=iC(e);r.marks={key:t.marks.key,attributes:Object.fromEntries(Object.entries(n.attributes).filter(([t])=>e.attributes[t]!==i.attributes[t]))}}let a=/* @__PURE__ */ new Set;for(let e of[...Object.values(r.parts),...r.marks?[r.marks]:[]]){for(let t of Object.values(e.attributes))a.add(t.array.buffer);`index`in e&&e.index&&a.add(e.index.buffer)}ew.postMessage(r,[...a])}})();