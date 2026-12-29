## Idea

`JSON.parse` ke baad `JSON.stringify` karne se wahi cheez wapas nahi milti jo aayi thi. Space aur line break kho jaate hain, jo field do baar likha tha wo ek baar reh jaata hai, aur `9007199254740991` se bada poora number badal sakta hai, kyunki JavaScript number ke itne hi digit rakhta hai. Yahan bag ke saath yahi hua: lab sahi tha, hamara padhna galat tha.

Isliye **raw body** rakho: wo bytes, kisi ke padhne se pehle. Isse saamne wali team se behas ek minute me khatam hoti hai, fault theek karke message dobara chalaya ja sakta hai, aur signature bhi theek inhi bytes par nikalta hai.

## Ek-ek kadam

**1. Bytes lo.**

```js
app.use(express.raw({ type: () => true }));
```

`express.json()` `Content-Type` dekhta hai aur jo `application/json` nahi hai use bina padhe jaane deta hai. Yahan har type ke liye `req.body` ek `Buffer` hai. Body ho hi nahi to ye nahi milta, isliye uski jagah khaali `Buffer` rakhte hain.

**2. Copy ko padho.** `JSON.parse` ek `try` me hai. Uska nateeja sirf `type` ke liye use hota hai. `event?.type` us body ko bhi sambhaalta hai jo bas `null` hai, aur wo sahi JSON hai.

**3. Dono haalat me rakho.** Support sabse pehle toote hue message ke baare me hi poochhega. Isliye `push` jawab se pehle hai, sahi padh lene ke baad nahi.

**4. Bytes gino, akshar nahi.** `Buffer` ka `raw.length` bytes me hota hai; text ka `length` nahi.

## Aam galtiyan

- `express.json()` ke baad `req.body` rakhna aur use "wapas text banana".
- Sirf wahi messages rakhna jo padhe ja sake.
- Raw body me donors ka niji data hota hai. Customer se tay karo ki use kaun padh sakta hai aur kitne din baad wo delete hoga.

## Poora solution

[[code-tabs]]
