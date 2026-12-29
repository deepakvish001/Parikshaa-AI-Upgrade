Har din ke liye, diye gaye total wale non-negative shares nikaalo jo plan ke sabse paas hon.

`V[i]` din `i` ka plan hai: har khet ke litres. Usme negative numbers ho sakte hain aur jod available paani `B[i]` ke barabar hona zaroori nahi. Asli shares `W[i]` ko:

- koi share negative nahi;
- din ke shares ka jod theek `B[i]`.

Aisi saari rows me plan ke sabse paas wali lo, jisme ye sabse chhota ho:

$$\sum_{j} (W_{ij} - V_{ij})^2$$

Theek ek hoti hai.

**`share_tank(V, B)` likho.** `V` shape `(m, d)` ka float array hai aur `B` shape `(m,)` ka. Har din alag solve hota hai.

**Shape `(m, d)` ka float array `W` return karo**, khet `V` wale order me. `B[i]` 0 ho to poori row 0. Inputs ko mat badalna.

Aas paas ka program din padhta hai aur shares print karta hai.
