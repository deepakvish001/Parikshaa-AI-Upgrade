**Find the earliest minute at which an ambulance reaches junction `n`, starting at junction `1` at minute `0`.** If it never can, print `-1`.

The city has `n` junctions and `m` two-way roads. Each road has:

- `w`: the minutes needed to cross it;
- a gate that repeats a cycle: **open** for `g` minutes, then **closed** for `r` minutes. The first open period begins at minute `0`.

The ambulance may enter a road at minute `x` only if the **whole** crossing fits inside one open period: with `c = g + r`, that means `(x mod c) + w ≤ g`. It may wait at a junction as long as it likes.

Write the function `earliestArrival(n, roads)` (in Python and C: `earliest_arrival`).
