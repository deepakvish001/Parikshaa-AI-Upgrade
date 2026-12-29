There are `n` machines and `m` two-way belts; with all belts running, every machine can reach every other one. On each of `q` days some belts are stopped for repair, and they run again before the next day. **For every day, find the number of groups.**

- A belt may join a machine to itself, and two machines may have several belts.
- Two machines are in the same **group** if tiles can still travel between them over running belts.

Write the function `countGroups(n, belts, queries)` (in Python and C: `count_groups`).
