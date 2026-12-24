A delivery rider starts at the kitchen, spot `1`. There are `n` spots in all, and exactly one road path leads from the kitchen to each spot. The road into spot `i` comes from an earlier spot `p[i]` and has a toll `t[i]`.

The rider has **one free-toll pass for each trip**. On a trip from the kitchen to a spot, one road of that path costs nothing. The rider picks the road with the biggest toll.

A spot is **reachable** with budget `B` when its trip costs at most `B`. The kitchen costs `0`.

**Find the smallest budget `B` for which at least `k` spots are reachable.**

Write the function `smallestBudget(n, k, parent, toll)` (in Python and C: `smallest_budget`) that returns it.
