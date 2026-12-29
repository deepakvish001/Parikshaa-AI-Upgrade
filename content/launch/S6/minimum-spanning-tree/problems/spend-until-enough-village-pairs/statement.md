Repair roads from cheapest to costliest, and stop once enough pairs of villages are linked. Find how many roads are repaired and the money spent.

- There are `n` villages and `m` damaged roads, numbered 1 to `m` in input order.
- Roads of equal cost are taken in the order of their numbers.
- A road is repaired **only if** its two villages cannot yet reach each other by repaired roads. Otherwise it is skipped and costs nothing.
- A **linked pair** is a pair of different villages that can reach each other.
- Stop right after the first repair that makes the number of linked pairs **at least `P`**.

**Return the number of roads repaired and the money spent.** If the number of pairs never reaches `P`, the answer is `-1`.

Write the function `repairUntil(n, P, roads)` (in Python and C: `repair_until`) that returns both.
