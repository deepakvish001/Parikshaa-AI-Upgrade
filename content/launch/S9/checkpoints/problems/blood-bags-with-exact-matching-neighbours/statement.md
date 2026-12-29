**Print any row of all the bags that has exactly `m` matches, as a list of group numbers, or `-1` if no row exists.**

- There are `n` bags of `k` blood groups, numbered `1` to `k`.
- There are `c[g]` bags of group `g`, and at least one of every group.
- All `n` bags stand in one row.
- Two neighbouring bags are a **match** if they are of the same group.
- The row must have **exactly** `m` matches: not one more, not one less.

Write the function `arrange(n, k, m, c)` that returns the row, or an empty list if there is none.
