Kisi ajnabi ke bheje secret ko apne secret se milao, bina ye dikhaye ki kitna sahi tha. **`compare.js` me `sameSecret(sent, right)` likho: dono ek hi text hon to `true`, warna `false`.**

Ek customer ki auditor ne hamara server dekha aur likha:

> 1. Aap secrets ko `===` se milate ho. Wo pehle galat akshar par ruk jaata hai, to jawab ka samay bata deta hai ki kitna sahi tha.
> 2. Trial server par aap ise badal chuke the. Wahan paanch akshar ka signature `500` deta tha.
> 3. Wahan sahi signature ke peeche `zz` jodne par bhi wo maan liya gaya.

`server.js` taiyaar hai. Wo function ko `X-Pay-Signature` ke signature aur `X-Office-Key` ki office key ke liye use karta hai, aur `false` par `401` deta hai.

1. `sent` gayab (`undefined`), khaali, chhota, bahut lamba, ya `é` jaise akshar wala ho sakta hai. Function kabhi throw nahi karta.
2. "Ek hi" ka matlab akshar-akshar. `AB12` `ab12` nahi hai, aur aakhir me kuch joda nahi ja sakta.
3. `right` set na ho (`undefined` ya khaali), to **kuch bhi** ek jaisa nahi, khaali `sent` bhi nahi.
4. `node:crypto` ke `timingSafeEqual` se milao. Use ek hi size ke do buffer chahiye, warna wo throw karta hai.
5. Hamare secret ki lambai bhi nahi dikhni chahiye: lambai alag hone par pehle khatam mat karo. `compare.js` `.length` nahi dekhta.

Aakhri do rules ek check `compare.js` me padhta hai. Aazmaane ke liye `POST /collector/sign` ko `{"text": "…"}` do, to us text ka collector wala signature milta hai. Server `process.env.PORT` par sunta hai.
