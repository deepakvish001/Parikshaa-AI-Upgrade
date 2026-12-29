Find the road whose closure cuts off the most kitchen-stand pairs.

- There are `n` junctions and `m` two-way roads, all connected. Two junctions may have more than one road.
- Each junction is a kitchen (`K`), an aircraft stand (`S`) or a plain crossing (`.`).
- A kitchen and a stand are **cut off** if no path joins them.
- Exactly one road is closed.

**Find the road cutting off the most (kitchen, stand) pairs, and that number.** On a tie take the smallest road number. If no closure cuts off any pair, answer `0 0`.

Write the function `worstRoad(n, kind, u, v)` (in Python and C: `worst_road`) that returns the road number and the number of pairs.
