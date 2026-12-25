An airport has `n` junctions joined by `m` two-way taxiways. A tug starts at junction `1` at minute `0` and must reach junction `n`. Driving one taxiway takes exactly `1` minute.

Junction `i` has a crossing light with number `p[i]`. If `p[i] = 0` there is no light. Otherwise the junction is **red** at every minute `t` with `t % p[i] = p[i] - 1`, and the tug may not be there at a red minute.

The tug **cannot stand still**, except at a junction with a holding bay (`bay[i] = 1`), where it may wait for any number of minutes. Waiting means being at that junction at the next minute, so it cannot wait into a red minute. It may pass through junctions and taxiways as often as it likes.

**Find the earliest minute at which the tug can be at junction `n`.** If it can never get there, the answer is `-1`.

Write the function `earliestMinute(n, p, bay, edges)` (in Python and C: `earliest_minute`).
