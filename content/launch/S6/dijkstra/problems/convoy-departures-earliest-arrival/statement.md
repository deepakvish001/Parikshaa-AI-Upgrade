**Find the earliest minute at which Balwinder can reach city `n`** from city `1`. If it can never be reached, the answer is `-1`.

- There are `n` cities and `m` one-way highways, usable only in a convoy.
- On highway `u → v` convoys leave at minute `f`, then every `p` minutes: `f`, `f + p`, `f + 2p`, and so on. The ride takes `t` minutes.
- He starts at minute `0` and may wait in any city as long as he likes.
- Reaching a city at the exact minute a convoy leaves is enough to join it.

Write `earliestArrival(n, highways)` (in Python and C: `earliest_arrival`), where each highway is `(u, v, t, f, p)`.
