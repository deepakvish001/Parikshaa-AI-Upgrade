Ek model 50 random trials se tune hua aur purana 5 se. Dono ko `b` trials ke same budget par fair compare karo.

**`fair_tuning(ours, base, again, top, b)` likho.** `ours` aur `base` saare trial scores ke 1-D float arrays (koi bhi length), bada behtar. Socho ek side apne recorded trials mein se `b` random nikaal kar best batati hai; $E(b)$ saare draws par us best ka exact average hai:

- `again = 0`: `b` **alag** trials, har set barabar mumkin;
- `again = 1`: `b` draws ek ke baad ek, har baar koi bhi trial barabar chance, to ek trial **dobara** aa sakta hai.

Barabar scores wale do trials phir bhi do trials hain.

Budget 1 se `top`, gap $E_{ours}(b) - E_{base}(b)$: gap `0.000001` se zyada ho to ours **ahead**, `-0.000001` se kam ho to **behind**, warna barabar. Order kai baar badal sakta hai.

**Chaar values return karo:** $E_{ours}(b)$, $E_{base}(b)$, 1 se `top` mein sabse chhota budget jahan ours ahead, aur sabse chhota jahan behind (koi na ho to `0`). Inputs ko mat badalna.
