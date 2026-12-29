## Idea

Bahut se systems event bhejne se pehle aisa karte hain: address se kuch aisa poochhte hain jo sirf uska maalik bata sake. Isse do baatein saabit hoti hain. Address sach me hamara hai, aur hamara program bheji hui cheez padhta hai. Ye kadam na ho to koi bhi lab ke form me hamara address likh kar hum par events ki baadh laa sakta hai.

Isliye jawab bilkul exact hona chahiye. Lab hamare body ko apne word se akshar-akshar milaata hai.

## Ek-ek kadam

**1. Pehle code.** `req.query` me address ka `?` ke baad wala hissa hota hai, pehle se decode kiya hua: `bag%20118` wahan `bag 118` hai. Jo `code` aaya hi nahi wo `undefined` hai, aur wo bhi hamare text ke barabar nahi, isliye ek hi comparison dono case sambhaal leta hai.

**2. Phir word.** Gayab word `undefined` hai aur khaali word `""`. Dono falsy hain.

**3. Sirf word, plain text me.**

```js
res.type("text/plain").send(word);
```

`res.json(word)` uske aas-paas quotes laga deta. Akela `res.send(word)` use `text/html` kehta hai, aur tab `<b>` jaisa word web page ka tukda ban jaata hai. Kisi anjaan ka text kabhi HTML bana kar wapas mat bhejo.

## Aam galtiyan

- Word ko `req.url` se haath se nikaalna aur `bag%20118` bhej dena.
- Code galat hone par bhi word bhej dena: tab koi bhi hamara address apne liye confirm kar sakta hai.
- Sirf ek seedhe word se try karna. Customer se "Confirm" dabwane se pehle space aur `&` ke saath test karo.

## Poora solution

[[code-tabs]]
