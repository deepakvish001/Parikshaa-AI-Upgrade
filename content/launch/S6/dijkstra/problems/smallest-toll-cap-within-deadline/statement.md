A transport company buys one **toll pass** for a trip from city `1` to city `n`. A pass has a level `X`: with it the truck may use any road whose toll is **at most `X`**, as often as it likes. A higher level costs more. Roads with a higher toll are closed to this truck.

There are `n` cities and `m` two-way roads. Each road has a driving time in minutes and a toll. The truck must reach city `n` within `T` minutes of driving; arriving at exactly `T` is in time.

**Find the smallest level `X` with which the truck can reach city `n` in time.** If no level works, the answer is `-1`. The level is always the toll of some road.

Write the function `smallestPass(n, T, roads)` (in Python and C: `smallest_pass`), where each road is `(u, v, time, toll)`.
