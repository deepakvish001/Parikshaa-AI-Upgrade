Table ka right hissa aise badlo ki poori table ki rank `k` tak ho, aur pehle `p` columns wahi rahein.

`A` me `m` rows aur `n` columns hain. **Simple** table (ek column) guna (ek row) wali zyada se zyada `k` tables ka jod hai. Pehle `p` columns **bilkul waise hi rehne chahiye**; sirf baaki `n - p` badal sakte hain.

Row $i$ ka care weight $w_i$ hai. Right hissa $R$ se $S$ ho to damage hai

$$\text{damage} = \sum_{i=1}^{m} w_i \sum_{j} (R_{ij} - S_{ij})^2$$

**`repair_map(A, p, k, w)` likho.**

**Right hissa $S$, `(m, n - p)` array, dhundo** jisse poori table (fixed columns aur uske baad $S$) simple ho aur damage sabse kam ho. **$S$ aur damage return karo.**

Akele fixed columns hi simple na hon to koi repair nahi: **`None` return karo**.

Fixed columns repeat ho sakte hain ya ek doosre ke mix ho sakte hain.
