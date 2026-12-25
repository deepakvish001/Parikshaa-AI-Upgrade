An undercover officer now runs the night desk of a lock-up with `n` holding cells. Every cell gets a **watch level**, a whole number from `1` to `k`. Giving cell `i` level `t` costs `cost[i][t]`. A higher level is not always dearer: it depends on which guard is free.

There are `m` corridors. A corridor `a b w` joins two cells, and the prisoners in them compare notes. If the two levels differ by `g`, it adds `w * g` to the cost.

There are also `r` standing orders. An order `a b d` means: **level of cell `a` minus level of cell `b` must be at most `d`**. The number `d` may be negative.

**Find the smallest total cost of a choice of levels that obeys every order. If no choice obeys all of them, return `-1`.**

Write the function `quietestPlan(n, k, cost, corridors, limits)` (in Python and C: `quietest_plan`).
