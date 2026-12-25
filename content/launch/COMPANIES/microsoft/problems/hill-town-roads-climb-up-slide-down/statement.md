Lakshmi delivers medicines in a hill town with `n` junctions and `m` two-way roads. Every road runs at one fixed **level**: road `k` joins junctions `u` and `v` at level `f`, both of its ends are at level `f`, and riding it takes `w` minutes.

At a junction, stairs and slides join all the levels. Going **up** from level `a` to a higher level `b` takes `b - a` minutes. Going **down** takes no time at all. Levels change only at junctions.

Lakshmi starts at junction `1` on the ground, level `0`. She is done as soon as she reaches junction `n`, on any level.

**Find the smallest number of minutes she needs, or `-1` if she cannot reach junction `n`.**

Write the function `fastestTrip(n, roads)` (in Python and C: `fastest_trip`). Each road is `(u, v, f, w)`.
