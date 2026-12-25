Think of an endless crystal with one atom at every point `(x, y, z)` with whole-number coordinates. Coordinates may be negative.

A **sub-crystal** is a set `S` of these atoms such that:

- the atom `(0, 0, 0)` is in `S`;
- if atoms `P` and `Q` are in `S`, then `P + Q` and `P - Q` are in `S` too (add or subtract coordinate by coordinate).

You can shift a copy of `S` by any whole-number step. The **thinness** of `S` is the number of shifted copies, counting `S` itself, that together cover every atom of the crystal exactly once. The whole crystal has thinness `1`. The atoms with an even `x` form a sub-crystal of thinness `2`. A set that needs endlessly many copies, like a single line of atoms, does not count here.

A sub-crystal is **enlarged** if there is a whole number `k ≥ 2` that divides all three coordinates of all its atoms. For example, the atoms with `x`, `y` and `z` all even form an enlarged sub-crystal of thinness `8`.

**Count the sub-crystals that have thinness at most `n` and are not enlarged.** Two sub-crystals are different if they are different sets of atoms, even if turning one gives the other. Give the answer modulo `10^9 + 7`.

Write the function `countSubCrystals(n)` (in Python and C: `count_sub_crystals`) that returns this number.
