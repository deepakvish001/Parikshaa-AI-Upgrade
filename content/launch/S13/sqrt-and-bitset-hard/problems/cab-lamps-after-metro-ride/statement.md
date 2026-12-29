**For each ride, say how many lamps are on at the end.** `n` stations form a tree: every station except `1` has a **parent** one step closer to station `1`.

Each station sends a type from `1` to `n`, and the cab has one lamp per type. At a station, the lamp of its type **switches**.

`q` events:

- `1 x t`: station `x` now sends type `t` (possibly unchanged).
- `2 u v`: a train starts at `u` with all lamps off and takes the shortest way to `v`; every station on the way, `u` and `v` included, switches once.

Rides do not change the stations.

Write `lampsLit(n, types, parents, events)` (in Python and C: `lamps_lit`) that returns the answers in order.
