## Idea

App kuch galat nahi karta. Jawab na aaye to wo jaan hi nahi sakta ki order jaate waqt khoya ya jawab aate waqt, isliye use dobara poochhna hi padta hai. Pehchaanna hamari taraf ka kaam hai: "ise main jaanta hoon". Iske liye order ka ek aisa naam chahiye jo har baar wahi ho. Photographer wo de deta hai: studio **aur** order number.

Dobara aaye order ko wahi job milta hai jo pehle se hai. App khush, aur machine hilti bhi nahi.

## Ek-ek kadam

**1. Char haalat, har ek ka ek sawaal.** Kya main is order ko jaanta hoon? Kya uska aakhri job fail hua? Kya details wahi hain? Sawaalon ka kram maayne rakhta hai: fail hua job pehle poochho, kyunki tab kaam ka kuch chhapa nahi, aur ho sakta hai photographer ne pages theek kiye hon.

**2. Number wahi, details alag: mana karo.** Chhaap dena andaaza hoga, aur chupchaap "aapke paas pehle se hai" kehna bhi. `409` ke saath purane job ka address ho, to koi insaan dekh sakta hai.

**3. Dekhna aur likhna ek hi kadam me.** Book padhne me 30 ms lagte hain. Saath aaye do ek jaise order dono "kuch nahi hai" padhte hain, aur dono job jod dete hain. Isliye ek order ka dekhna aur likhna pichhle order ke dekhne-likhne ka intezaar karta hai:

```js
const mine = last.then(work);
last = mine.catch(() => {});
```

Yahan sirf book intezaar karti hai. Chhapai shuru ki jaati hai, uska await nahi hota, warna ek yearbook baaki sabko rok deti.

## Aam galtiyan

- Sirf order number milaana: studio Lens ke order 112 ko studio Tarang ka job milta hai, aur wo kabhi chhapta nahi.
- Dono ko jodkar ek text banana: alag studio aur alag order ka juda hua text ek jaisa nikal sakta hai. Fields ek-ek karke milao.
- Copies aur pages ko bhi naam ka hissa maanna: tab badla hua order bhi bas chhap jaata hai.

## Customer se kya kahein

"App jis order ko paanch baar bheje wo ek baar chhapta hai. Koi photographer chhapte hue order ko badle to app ye bata deta hai, dono nahi chhaapta. Doosre crate ka bill wapas lena chahiye."

## Poora solution

[[code-tabs]]
