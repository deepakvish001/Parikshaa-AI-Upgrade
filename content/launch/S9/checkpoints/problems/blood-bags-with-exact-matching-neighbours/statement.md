A blood camp collected bags of `k` blood groups, numbered `1` to `k`. There are `c[g]` bags of group `g`, and at least one of every group. All `n` bags must stand in one row on a shelf.

Two neighbouring bags are a **match** if they are of the same group. The camp doctor uses the matches to test her counting software, so the row must have **exactly** `m` matches: not one more, not one less.

**Print any such row as a list of group numbers, or `-1` if no row exists.**

Write the function `arrange(n, k, m, c)` that returns the row, or an empty list if there is none.
