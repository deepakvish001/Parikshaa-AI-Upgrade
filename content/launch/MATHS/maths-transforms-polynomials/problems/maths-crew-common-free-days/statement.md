There are `n` actors and `m` days, numbered `0` to `m-1`. Bit `j` (worth `2^j`) of `free[i]` is `1` when actor `i` is free on day `j`, and actor `i` is a **senior** when `senior[i]` is `1`. A **crew** is a set of **exactly `k` different actors with at least one senior**. It can shoot on a day only when **all** its actors are free.

**For every `d` from `0` to `m`, find how many crews have exactly `d` shooting days, modulo 998244353.** Actors with equal numbers are different actors, and order inside a crew does not matter.

Write the function `crewCounts(m, k, free, senior)` (in Python and C: `crew_counts`) that returns these `m + 1` counts.
