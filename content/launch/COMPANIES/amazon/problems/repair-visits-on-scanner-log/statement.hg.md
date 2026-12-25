Ek parcel scanner har parcel ke liye ek character likhta hai: scan chala to `0`, fail hua to `1`. Tumhe log ka ek **stretch** (lagataar parcels) padhna hai.

Stretch saaf karne ke liye mechanic repair visits karta hai. Ek visit zyada se zyada `m` fail scans theek karti hai, aur wo **stretch ke andar lagataar** hone chahiye, beech me koi `0` nahi. To stretch ke andar `len` failures ki ek run ko `len / m` visits chahiye, upar round karke. Stretch ke bahar ke failures se koi matlab nahi.

**Sabse lambe stretch ki length batao jise zyada se zyada `k` visits chahiye.**

Function `longestStretch(log, m, k)` likho (Python aur C me: `longest_stretch`).
