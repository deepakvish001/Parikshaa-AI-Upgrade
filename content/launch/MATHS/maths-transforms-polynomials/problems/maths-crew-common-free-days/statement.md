A film unit has `n` actors and a shooting plan of `m` days, numbered `0` to `m-1`. Actor `i` has a number `free[i]`: bit `j` of it (the bit worth `2^j`) is `1` when the actor is free on day `j`. Actor `i` is a **senior** when `senior[i]` is `1`.

A **crew** is a set of **exactly `k` different actors with at least one senior** among them. A crew can shoot on a day only when **all** its actors are free that day.

**For every `d` from `0` to `m`, find how many crews have exactly `d` shooting days, modulo 998244353.** Actors with equal numbers are different actors, and the order inside a crew does not matter.

Write the function `crewCounts(m, k, free, senior)` (in Python and C: `crew_counts`) that returns these `m + 1` counts.
