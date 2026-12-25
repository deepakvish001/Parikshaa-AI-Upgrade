The airport city has `n` junctions and `m` two-way service roads. From every junction you can reach every other one. Each junction is a **kitchen** (`K`), an **aircraft stand** (`S`) or a plain crossing (`.`). Two junctions may be joined by more than one road.

A kitchen and a stand are **cut off** from each other if no path joins them. Tomorrow exactly one road will be closed for repair.

**Find the road whose closure cuts off the largest number of (kitchen, stand) pairs, and that number.** If several roads give the same number, take the smallest road number. If no closure cuts off any pair, answer `0 0`.

Write the function `worstRoad(n, kind, u, v)` (in Python and C: `worst_road`) that returns the road number and the number of pairs.
