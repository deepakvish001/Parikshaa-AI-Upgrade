## Idea

Hamara jawab raaste me kho jaaye to lab jaan hi nahi sakta ki event mila ya nahi. Uske paas do raaste hain: dobara bheje aur double ka khatra le, ya chup rahe aur khone ka khatra le. Har saavdhaan system dobara bhejta hai. Isliye **double sambhaalna hamara kaam hai**, unki galti nahi: wahi event do baar aaye to nateeja ek baar jaisa hi rahe.

`id` batata hai ki event kaun sa hai. Jo gina ja chuka, use hum likh lete hain.

## Ek-ek kadam

**1. Pehle event ko dekho.** Kharaab event ko kuch bhi likhne se pehle mana karo, taaki uska `id` theek kiye hue event ke liye khaali rahe.

**2. Ya to jaana hua hai, ya gino.**

```js
if (!book.seen.includes(id)) { /* add, remember, write */ }
```

**3. Dono baatein ek hi baar me likho.** Naya total aur `id` file me saath jaate hain. Ek ke baad ek likhte to beech ke crash se bag gina hua par yaad nahi, ya yaad par gina nahi reh jaata.

**4. Dohraane par wahi jawab.** Lab bas ye sunna chahta hai: "haan, mere paas hai". `409` sach hota par bekaar: lab use failure padhta hai aur teesri baar bhejta hai.

## Aam galtiyan

- **Memory me `Set`.** Agle deploy tak chalta hai. Dohraaye event aksar restart ke turant baad aate hain, kyunki line restart ne hi todi thi.
- **Camp aur bags milaana.** 12 bags wale do box repeat nahi hain.
- **Poora event milaana.** `try` har baar alag hota hai.
- `seen` hamesha badhta rehta hai. Asli customer ke yahan har id ke saath time rakho aur lab ki aakhri koshish se purane hata do; unse poochho ki wo kitne din hai.

## Poora solution

[[code-tabs]]
