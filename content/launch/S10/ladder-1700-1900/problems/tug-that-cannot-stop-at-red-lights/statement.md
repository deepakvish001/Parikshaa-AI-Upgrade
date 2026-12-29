Find the earliest minute at which the tug can be at junction `n`.

There are `n` junctions joined by `m` two-way taxiways. The tug starts at junction `1` at minute `0`. Driving one taxiway takes exactly `1` minute.

Junction `i` has a light number `p[i]`. If `p[i] = 0` there is no light. Otherwise the junction is **red** at every minute `t` with `t % p[i] = p[i] - 1`, and the tug may not be there at a red minute.

The tug **cannot stand still**, except at a junction with a holding bay (`bay[i] = 1`), where it may wait any number of minutes. Waiting means being there at the next minute, so it cannot wait into a red minute. Junctions and taxiways can be used as often as you like.

**Return that earliest minute**, or `-1` if it can never get there.

Write the function `earliestMinute(n, p, bay, edges)` (in Python and C: `earliest_minute`).
