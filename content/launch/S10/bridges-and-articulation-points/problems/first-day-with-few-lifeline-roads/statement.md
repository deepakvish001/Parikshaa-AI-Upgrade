A hill district has `n` villages and some old two-way roads. Using only the old roads, every village can already reach every other. Two villages may be joined by more than one road.

A road is a **lifeline** if closing that road alone leaves some pair of villages with no route. The district has a list of `q` planned roads and builds them in the given order, one each day: the first on day `1`, the second on day `2`, and so on.

**Find the first day at the end of which there are at most `k` lifeline roads.** New roads count too. If this is already true before any building, the answer is `0`. If it is not true even after all `q` roads, the answer is `-1`.

Write the function `fewLifelinesDay(n, k, old, plan)` (in Python and C: `few_lifelines_day`).
