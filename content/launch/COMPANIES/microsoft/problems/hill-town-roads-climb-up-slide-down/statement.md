There are `n` junctions and `m` two-way roads. Road `k` joins `u` and `v` at level `f` (both ends are at level `f`) and takes `w` minutes. **Find the smallest number of minutes from junction `1` to junction `n`, or `-1` if it cannot be reached.**

- Levels change only at junctions.
- Going **up** from level `a` to a higher level `b` takes `b - a` minutes. Going **down** takes no time.
- You start at junction `1` on the ground, level `0`.
- You are done as soon as you reach junction `n`, on any level.

Write the function `fastestTrip(n, roads)` (in Python and C: `fastest_trip`). Each road is `(u, v, f, w)`.
