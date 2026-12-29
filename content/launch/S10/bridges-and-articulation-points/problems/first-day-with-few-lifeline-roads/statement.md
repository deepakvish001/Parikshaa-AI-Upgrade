New roads are built one per day. Find the first day after which at most `k` roads are lifelines.

- There are `n` villages and some old two-way roads. The old roads already connect every village. Two villages may have more than one road.
- A road is a **lifeline** if closing that road alone leaves some pair of villages with no route.
- `q` planned roads are built in the given order: the first on day `1`, the second on day `2`, and so on. New roads count as roads too.

**Find the first day at whose end there are at most `k` lifeline roads.** If already true before building, answer `0`. If not true even after all `q` roads, answer `-1`.

Write the function `fewLifelinesDay(n, k, old, plan)` (in Python and C: `few_lifelines_day`).
