40 housing societies ke ek federation ne sign karne se pehle hamara server dekhne ek auditor bheji. Unki chitthi me likha hai:

> 1. Aap secrets ko `===` se milate ho. Wo pehle galat akshar par ruk jaata hai, to jawab ka samay bata deta hai ki kitna sahi tha.
> 2. Trial server par aap ise badal chuke the. Wahan paanch akshar ka signature `500` deta tha.
> 3. Wahan sahi signature ke peeche `zz` jodne par bhi wo maan liya gaya.

**`compare.js` me `sameSecret(sent, right)` likho.** Dono ek hi text hon to jawab `true`, warna `false`. Baaki sab taiyaar hai: `server.js` ise `X-Pay-Signature` ke signature aur `X-Office-Key` ki office key ke liye use karta hai. `false` par wo `401` deta hai.

- `sent` wo hai jo kisi ajnabi ne likha: gayab (`undefined`), khaali, chhota, bahut lamba, `é` jaise akshar wala. Function kabhi throw nahi karta.
- "Ek hi" ka matlab akshar-akshar. `AB12` `ab12` nahi hai, aur aakhir me kuch joda nahi ja sakta.
- `right` hamara hai. Wo set hi na ho (`undefined` ya khaali), to **kuch bhi** ek jaisa nahi hai, khaali `sent` bhi nahi.
- Milane ka kaam `node:crypto` ka `timingSafeEqual` karta hai. Use ek hi size ke do buffer chahiye, warna wo throw karta hai.
- Office ne apni key khud chuni hai, isliye uski lambai bhi nahi dikhni chahiye. Lambai alag hone par kuch bhi pehle khatam na ho: `compare.js` `.length` nahi dekhta.

Aakhri do baatein koi request nahi dikha sakti, isliye ek check unhe `compare.js` me padhta hai. Aazmaane ke liye `POST /collector/sign` ko `{"text": "…"}` do, to us text ka collector wala signature milta hai. Server `process.env.PORT` par sunta hai.
