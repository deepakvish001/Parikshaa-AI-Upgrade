**Find the smallest pass level `X` with which a truck can get from city `1` to city `n` in time.** If no level works, the answer is `-1`.

- A pass of level `X` lets the truck use any road whose toll is **at most `X`**, as often as it likes. Other roads are closed to it.
- There are `n` cities and `m` two-way roads. Each road has a driving time in minutes and a toll.
- The truck must reach city `n` within `T` minutes of driving; exactly `T` is in time.

The level is always the toll of some road.

Write `smallestPass(n, T, roads)` (in Python and C: `smallest_pass`), where each road is `(u, v, time, toll)`.
