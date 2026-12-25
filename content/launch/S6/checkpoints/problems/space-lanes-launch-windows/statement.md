There are `n` planets and `m` two-way lanes. A shuttle starts on planet `1` at minute `0`. Lane `i` joins planets `u` and `v`, takes `t` minutes to fly, and has a period `p`: the shuttle may **start** flying it only at a minute that is a multiple of `p` (minute `0` is a multiple of every `p`). The shuttle may wait on a planet as long as it likes.

**Find the earliest minute at which the shuttle can be on planet `n`.** If it can never get there, the answer is `-1`.

Write the function `earliestArrival(n, lanes)` (in Python and C: `earliest_arrival`).
