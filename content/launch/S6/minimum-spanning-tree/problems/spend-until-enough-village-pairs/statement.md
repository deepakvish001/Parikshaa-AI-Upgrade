A block has `n` villages and `m` damaged roads, numbered 1 to `m` in input order. The block engineer goes through the roads from the **cheapest to the costliest**; roads of equal cost are taken in the order of their numbers. She repairs a road **only if** its two villages cannot yet reach each other by repaired roads. Otherwise she skips it and spends nothing.

A **linked pair** is a pair of different villages that can reach each other. She stops right after the first repair that makes the number of linked pairs **at least `P`**.

**Find how many roads she repairs and how much money she spends.** If the number never reaches `P`, the answer is `-1`.

Write the function `repairUntil(n, P, roads)` (in Python and C: `repair_until`) that returns both.
