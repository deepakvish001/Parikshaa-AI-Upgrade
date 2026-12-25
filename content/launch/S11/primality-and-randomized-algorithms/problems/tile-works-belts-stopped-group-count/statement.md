A tile works has `n` machines: presses, dryers and kilns. There are `m` belts. Each belt joins two machines and carries tiles both ways. It may join a machine to itself, and two machines may have several belts. With all belts running, every machine can reach every other one.

Two machines are in the same **group** if tiles can still travel between them over running belts.

On each of `q` days some belts are stopped for repair. The belts start running again before the next day. **For every day, find the number of groups.**

Write the function `countGroups(n, belts, queries)` (in Python and C: `count_groups`).
