Wo pehla jump nikaalo jiske baad sui dial ke top ke paas ho.

- Dial par marks `0` se `m − 1` hain, `0` top par.
- Sui `0` se shuru hoti hai aur har strike par `v` marks aage jump karti hai. `k` strikes ke baad wo `(k·v) mod m` par hai.
- Mark `q` **top ke paas** hai agar wo `0` se, kisi bhi taraf se, zyada se zyada `w` marks door ho: `min(q, m − q) ≤ w`.

**Wo pehla strike `k ≥ 1` batao jiske baad sui top ke paas ho, aur tab wo kis mark par hai.**

Function `nearTop(m, v, w)` likho (Python aur C me: `near_top`). Kai independent cases hain.
