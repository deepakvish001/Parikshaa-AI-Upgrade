Find the smallest total cost of giving every cell a level that obeys every order.

- `n` cells each get a level from `1` to `k`. Giving cell `i` level `t` costs `cost[i][t]`; a higher level is not always dearer.
- `m` corridors: `a b w` joins two cells; if their levels differ by `g`, it adds `w * g` to the cost.
- `r` standing orders: `a b d` means **level of cell `a` minus level of cell `b` must be at most `d`**. `d` may be negative.

Write the function `quietestPlan(n, k, cost, corridors, limits)` (in Python and C: `quietest_plan`). **Return the smallest total cost, or `-1` if no choice obeys all orders.**
