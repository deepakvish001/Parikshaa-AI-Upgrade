Measurement columns ko standardise karke har naye aam ko sabse paas wale centre wale crate mein daalo.

**`pick_crates(known, crate, new)` likho.** `known` `(n, d)`, `crate` `n` whole numbers `0` se `k - 1` (har crate khaali nahi), `new` `(m, d)`.

1. Har column ka mean $\mu$ aur spread $\sigma$ sirf **known** aamon se lo; $\sigma^2$, $(x - \mu)^2$ ka average hai (`n` se divide).
2. Har value, known ya nayi, ko $(x - \mu) / \sigma$ banao. Jis column mein saare known aamon ki **same value** ho wo poora chhod do.
3. Crate ka centre uske known aamon ki badli rows ka mean hai.
4. Naya aam sabse paas wale centre mein jaata hai, $\sqrt{\sum_j (z_j - c_j)^2}$ se, $z$ uski badli row, $c$ centre.

**Length `m` ke do arrays return karo:** crate aur uske centre tak doori. `0.000000001` se kam farak wali doori barabar; sabse chhota crate number. Saare columns chhoot jaayein to saari doori 0. Inputs ko mat badalna.
