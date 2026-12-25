A metro network has `n` stations. It has no loops: every station except station `1` is joined by one track to its **parent** station, which is one step closer to station `1`. So there is exactly one shortest way between any two stations.

Each station sends a signal of one type, a number from `1` to `n`. The driver's cab has one lamp for each type. When the train is at a station, the lamp of that station's type **switches**: if it was off it goes on, and if it was on it goes off.

`q` events come one after another:

- `1 x t`: from now on, station `x` sends type `t`. It may be the type it already had.
- `2 u v`: a train starts at `u` with all lamps off and takes the shortest way to `v`. Every station on the way switches one lamp once, `u` and `v` included.

**For each ride, say how many lamps are on at the end.** Rides do not change the stations.

Write the function `lampsLit(n, types, parents, events)` (in Python and C: `lamps_lit`) that returns the answers in order.
