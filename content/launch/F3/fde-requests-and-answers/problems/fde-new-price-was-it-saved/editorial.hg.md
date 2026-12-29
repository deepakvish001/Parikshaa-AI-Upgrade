## Samasya

**Har Save ke baad wahi record dikhao jo builder ke system mein sach mein rakha hai.**

```text
Input
1
{"flat": {"unit": "A-704", "price": 720000000}, "saves": [{"change": {"price": 690000000}, "status": 204, "body": ""}, {"change": {"floor": 7}, "status": 200, "body": "{\"unit\": \"A-704\", \"price\": 690000000, \"floor\": 7}"}]}

Output
{"screens": [{"price": 690000000, "unit": "A-704"}, {"floor": 7, "price": 690000000, "unit": "A-704"}]}
```

204 price ko pakka karta hai par dohraata nahi, isliye 690000000 hum khud likhte hain. Phir 200 floor ke saath poora record laata hai.

## Samasya samjho

- `change` mein sirf badle hue fields hain, poora record kabhi nahi.
- `204` ka vaada hai ki body nahi hai, isliye kuch parse nahi karna.
- `200` par builder ka record hi sach hai, chahe wo bheje hue se alag ho.

> **Note:** Asli screen ye bhi batati hai ki badlaav kyun mana hua. Uska text aksar 4xx jawab ki body mein hota hai.

## Hal tak pahuncho

### Example 1: shaam ko jodi gayi ek parking

Flat C-1 hai, price 100. Parking ko 1 karo, aur bina body ka 500 aata hai: screen waisi hi rahti hai. Dobara bhejo, aur 204 aata hai: ab price 100 aur parking 1 dikhta hai.

**Kyun ye example?** Dono jawabon ki body khaali hai, aur farak sirf status batata hai.

### Brute force

Naya record ek ek field karke banao, pehle change mein dekho, phir screen par. Record wahi banta hai, bas lines zyada lagti hain.

### Optimal

Faisla status ko karne do. 200 par sirf parse ki hui body return karo. 204 par naya dict return karo, jismein `flat` ke upar `change` rakha ho. Warna `flat` return karo. Body sirf pehla raasta kholta hai.

## Code likho

Input padho, `after_save` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f) per save hai aur extra space O(f) hai.

Aam galti: Ye likhna ki "body ho to use lo, warna purana record rakho". Tab 204 failure jaisa dikhta hai, aur staff do baar Save dabata hai.

**204 ke baad ki khamoshi haan hai; 500 ke baad ki nahi.**
