Ek temple ki ghadi ke gol dial par `m` nishaan hain, `0` se `m − 1` tak. Nishaan `0` sabse upar hai. Sui nishaan `0` se shuru hoti hai, aur ghanti ke har strike par `v` nishaan aage koodti hai. `k` strikes ke baad wo nishaan `(k·v) mod m` par hoti hai.

Nishaan `q` **upar ke paas** hai agar wo nishaan `0` se zyada se zyada `w` nishaan door ho, kisi bhi taraf se ginne par: `min(q, m − q) ≤ w`.

**Wo pehla strike `k ≥ 1` batao jiske baad sui upar ke paas ho, aur us waqt ka nishaan bhi.**

Function `nearTop(m, v, w)` likho (Python aur C me: `near_top`). Kai alag cases hain.
