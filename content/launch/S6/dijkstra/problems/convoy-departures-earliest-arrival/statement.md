Trucks may use a highway only in a police **convoy**. There are `n` cities and `m` one-way highways. On highway `u → v`, the first convoy leaves at minute `f`, and then one leaves every `p` minutes: at `f`, `f + p`, `f + 2p`, and so on. The ride takes `t` minutes.

Balwinder is in city `1` at minute `0`. He may wait in any city as long as he likes. If he reaches a city at the exact minute a convoy leaves, he can join it.

**Find the earliest minute at which he can reach city `n`.** If he can never reach it, the answer is `-1`.

Write the function `earliestArrival(n, highways)` (in Python and C: `earliest_arrival`), where each highway is `(u, v, t, f, p)`.
