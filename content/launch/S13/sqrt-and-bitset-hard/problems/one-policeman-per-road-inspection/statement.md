**For each of `q` visits `l r`, find the smallest total cost of policemen, or `-1`.** A city has `n` crossings and `m` roads, numbered `1` to `m`; two crossings may have several roads.

On a visit only roads `l` to `r` matter. Each needs a policeman at **exactly one** of its two ends. A policeman at a crossing watches every road meeting there, and costs `w_i` for crossing `i`. Other roads have no rule.

Visits are separate, each starting with no policemen.

Write `guardCosts(n, pay, roads, visits)` (in Python and C: `guard_costs`) that returns the answers in order.
