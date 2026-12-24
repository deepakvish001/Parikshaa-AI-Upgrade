A museum has `n` rooms and `m` passages. Each passage joins two rooms in both directions. Every room has one lamp. At second `0` the guard switches on the lamps of `k` chosen rooms. A lit lamp wakes its neighbours: at each next second, every dark room that has a passage to a lit room lights up.

**For each second `0, 1, 2, ...` up to the last second when some lamp lights up, tell how many lamps light up in that second.** Also tell how many rooms stay dark forever.

Write the function `lampsPerSecond(n, passages, chosen)` (in Python and C: `lamps_per_second`) that returns the list of counts and the number of dark rooms.
