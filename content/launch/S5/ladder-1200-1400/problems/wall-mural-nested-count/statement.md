There are `n` murals on a wall marked from `0` to `10^6` metres. Mural `i` covers **metre `l[i]` to metre `r[i]`**. Murals may overlap.

Mural `j` lies **inside** mural `i` when `l[i] ≤ l[j]` and `r[j] ≤ r[i]`. Sharing an end is allowed: `2` to `4` lies inside `2` to `6`.

**For every mural, print how many other murals lie inside it.**

No two murals have the same pair `l r`. A mural is never counted inside itself.

Write the function `countInside(l, r)` (in Python and C: `count_inside`) that returns the count for every mural, in input order. There can be `5 · 10^4` murals, so checking every pair is too slow.
