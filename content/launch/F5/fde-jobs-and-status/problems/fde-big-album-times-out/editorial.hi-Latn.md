## Idea

Request ek phone call hai: ek ghante tak line koi nahi pakadta. Isliye lambe kaam ka jawab result nahi, ek **raseed** hai. `202 Accepted` kehta hai "humne le liya, abhi hua nahi hai", aur `Location` batata hai ki kahan poochhna hai. Ab kaam aur jawab alag hain, dono ko sirf job ka record jodta hai.

Gateway ka timeout badhane se dikkat sirf aage khisakti. Agla bada album, network khota phone, ya band kiya laptop call phir kaat deta.

## Ek-ek kadam

**1. Jo abhi mana ho sakta hai, abhi mana karo.** `202` ke baad studio ghar chala jaata hai. Order me photos hi nahi hain to ye unhe tabhi sunna chahiye jab wo screen dekh rahe hain, `400` ke saath.

**2. Record banao, phir kaam shuru karo, bina `await` ke:**

```js
printAlbum({ album, photos }).then(noteTheSheets, noteTheError);
```

**3. Fail hona bhi suno.** Is promise ka intezaar ab koi nahi karta, isliye uska error bhi koi aur nahi pakadta. Node me bina pakde reject hua promise **poora process** band kar deta hai, aur uske saath har doosra album.

**4. Id se poochho.** `GET /jobs/:id` sirf record padhta hai. Fail hua job bhi "mera job kaisa hai" ka achha jawab hai: `200` aur `"state": "failed"`, `500` nahi.

## Aam galtiyan

- Print ke aage `await` reh gaya: `202` ek ghante baad aata hai.
- "Job" ke liye ek hi variable: doosra studio pehle ko mita deta hai.

## Customer se kya kahein

"Screen ab turant jawab deti hai aur album ka haal dikhati hai. Jis studio ko `working` dikhta hai uske paas dobara dabane ki wajah nahi." (Wo phir bhi daba sakte hain; agla sudhaar wahi hai: ek hi order do baar aana.)

## Poora solution

[[code-tabs]]
