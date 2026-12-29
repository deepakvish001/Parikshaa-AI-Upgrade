**Count the sub-crystals with thinness at most `n` that are not enlarged, modulo `10^9 + 7`.** An endless crystal has an atom at every point `(x, y, z)` with whole-number coordinates, negative ones too.

A **sub-crystal** is a set `S` of atoms with:

- `(0, 0, 0)` in `S`;
- if `P` and `Q` are in `S`, so are `P + Q` and `P - Q` (coordinate by coordinate).

Its **thinness** is the number of shifted copies, `S` included, that cover every atom exactly once. The whole crystal has thinness `1`; atoms with even `x` have thinness `2`. Sets needing endlessly many copies (like one line) do not count.

`S` is **enlarged** if some whole `k ≥ 2` divides all coordinates of all its atoms (all-even atoms: thinness `8`). Different sets of atoms are different sub-crystals.

Write `countSubCrystals(n)` (in Python and C: `count_sub_crystals`) that returns this number.
