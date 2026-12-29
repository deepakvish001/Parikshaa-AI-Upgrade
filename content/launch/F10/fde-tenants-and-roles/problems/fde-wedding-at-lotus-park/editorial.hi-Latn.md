## Idea

Jo cheez kai customers share karte hain, use ek hi customer khatam kar sakta hai. Ise **noisy neighbour** kehte hain: message line, queue, database. Poore install ki ek limit message company ko bachati hai, aur kisi ko nahi. **Har tenant** ki apni limit ho, tabhi Lotus Park ki shaadi me Tulip Heights ka kaam chalta rehta hai.

## Ek-ek kadam

**1. Har society ki ginti, uske minute ke saath.**

```js
if (counts.get(society)?.minute !== minute) counts.set(society, { minute, used: 0 });
```

Ginti khaali karne ke liye koi timer nahi. Naye minute ka pehla message purana minute dekhta hai aur nayi shuruaat karta hai. Key society hai: guard key hota to das guards ki das limits hotin.

**2. Pehle lo, phir bhejo.** Node ek waqt me code ka ek hi tukda chalata hai, aur sirf `await` par doosre ko mauka deta hai. Isliye bina `await` ke dekhna aur jodna ek hi kadam hai. Beech me `sendAll` ho to un 30 ms ke saare taps wahi khaali jagah dekhte hain.

**3. Jo use nahi hua, wapas do.** Line fail ho to usi count object ko uske messages wapas milte hain. Is beech naya minute shuru ho gaya ho to purana object bhula diya jaata hai, aur naye minute ko muft me kuch nahi milta.

**4. Aisa jawab jo kaam aaye.** `retry-after` app ko batata hai ki kab phir try kare. Jo kabhi nahi samaayega uske liye `400`: `429` par app hamesha try karta rehta.

## Aam galtiyan

- **Shaadi ke baad sabki ek limit badha dena.** Agli shaadi aur badi hogi.
- **Mana ki gayi requests ginna.** Jaldi-jaldi try karne wala app phir apni hi society ko band kar deta hai.

## Customer ke yahan

Saare plans ka jod line se bada ho sakta hai. Agli society ko bechne se pehle ye batao. Aur memory ki ginti ek process ke liye hai: do servers hon to wo shared store me honi chahiye.

[[code-tabs]]
