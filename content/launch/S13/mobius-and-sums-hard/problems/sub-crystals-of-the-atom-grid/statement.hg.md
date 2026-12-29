**Thinness `n` tak wale aur enlarged na hone wale sub-crystals gino, modulo `10^9 + 7`.** Ek anant crystal me har whole-number point `(x, y, z)` par atom hai, negative par bhi.

**Sub-crystal** atoms ka set `S` hai jisme:

- `(0, 0, 0)` `S` me ho;
- `P` aur `Q` `S` me hon to `P + Q` aur `P - Q` bhi (har coordinate alag).

**Thinness** un khiski copies ki ginti hai, `S` samet, jo har atom ko theek ek baar cover karein. Poore crystal ki `1`; even `x` wale atoms ki `2`. Anant copies chahne wale sets (jaise ek line) nahi gine jaate.

`S` **enlarged** hai agar koi whole `k ≥ 2` uske saare atoms ke saare coordinates divide kare (sab even wale: thinness `8`). Atoms ke alag sets alag sub-crystals hain.

`countSubCrystals(n)` likho (Python aur C me: `count_sub_crystals`) jo ye ginti lautaye.
