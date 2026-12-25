Leela plants one row of `n` fruit trees. For every place in the row she picks one of `k` varieties, and she has as many young trees of each variety as she wants.

Bees need a mix of flowers. So she asks that **every `w` trees that stand one after another have at least `t` different varieties**. If the row has fewer than `w` trees, there is no such group, and every row is fine.

**Count the rows that follow this rule**, modulo `1000000007`. Two rows are different if some place has different varieties.

Write the function `countRows(n, w, t, k)` (in Python and C: `count_rows`) that returns this number.
