**Find the smallest budget `B` for which at least `k` spots are reachable.**

- There are `n` spots. The kitchen is spot `1`, and exactly one path leads from it to each spot. The road into spot `i` comes from an earlier spot `p[i]` and has a toll `t[i]`.
- On each trip from the kitchen to a spot, **one road of that path is free**. The rider picks the road with the biggest toll.
- A spot is **reachable** with budget `B` when its trip costs at most `B`. The kitchen costs `0`.

Write `smallestBudget(n, k, parent, toll)` (in Python and C: `smallest_budget`) that returns it.
