**Find the earliest second at which an ambulance reaches junction `n`, starting at junction `1` at second `0`,** or `-1` if it cannot.

- There are `n` junctions and `m` two-way roads.
- A road takes `len` seconds to drive.
- Each of its ends has a signal. Both repeat the same cycle from second `0`: **green for `g` seconds, then red for `r` seconds**.
- So the road can be entered at second `x` only if `x mod (g + r) < g`. Once inside, the ambulance drives on without stopping.
- It may wait at a junction for as long as it likes.

Write the function `earliestArrival(n, u, v, len, g, r)` (in Python and C: `earliest_arrival`).
