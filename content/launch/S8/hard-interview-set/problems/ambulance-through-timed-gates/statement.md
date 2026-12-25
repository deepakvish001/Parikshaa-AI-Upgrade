A city has `n` junctions and `m` two-way roads. An ambulance starts at junction `1` at minute `0` and must reach the hospital at junction `n`.

Crossing road `i` takes `w` minutes. The road has a gate that repeats a cycle: **open** for `g` minutes, then **closed** for `r` minutes. The first open period begins at minute `0`.

The ambulance may enter a road at minute `x` only if the **whole** crossing fits inside one open period: with `c = g + r`, that means `(x mod c) + w ≤ g`. It may wait at a junction for as long as it likes.

**Find the earliest minute at which the ambulance reaches junction `n`.** If it never can, print `-1`.

Write the function `earliestArrival(n, roads)` (in Python and C: `earliest_arrival`).
