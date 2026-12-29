**Find the earliest minute at which a shuttle can be on planet `n`.** If it can never get there, the answer is `-1`.

- There are `n` planets and `m` two-way lanes. The shuttle starts on planet `1` at minute `0`.
- Lane `i` joins planets `u` and `v`, takes `t` minutes to fly, and has a period `p`.
- The shuttle may **start** flying a lane only at a minute that is a multiple of `p` (minute `0` is a multiple of every `p`).
- It may wait on a planet as long as it likes.

Write `earliestArrival(n, lanes)` (in Python and C: `earliest_arrival`).
