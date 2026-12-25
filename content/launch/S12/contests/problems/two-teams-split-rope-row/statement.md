A scout camp has `n` tree houses. There are `m` ropes, hanging in a numbered row in the store, and rope `i` can join houses `u[i]` and `v[i]`.

Two troops share the ropes. The first troop takes a **block** of the row: all ropes from number `L` to number `R`, with `1 ≤ L ≤ R ≤ m`. The second troop gets **all the other ropes**. Each troop then ties its own ropes between the houses, at a different time.

A troop is happy if, using only its own ropes, it can get from every house to every other house.

**Count the blocks `(L, R)` for which both troops are happy.**

Write the function `countBlocks(n, ropes)` (in Python and C: `count_blocks`) that returns the count. `ropes[i]` is the pair of houses of rope `i + 1`.
