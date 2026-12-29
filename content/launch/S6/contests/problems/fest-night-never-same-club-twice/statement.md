**Find the fewest minutes in which Meera can walk from stall `1` to stall `n`.** If she cannot reach it at all, the answer is `-1`.

- There are `n` stalls joined by `m` two-way lanes. Lane `i` joins stalls `u_i` and `v_i`, takes `w_i` minutes, and is decorated by club `c_i`.
- She **may not walk two lanes of the same club one right after the other**. Her first lane can be of any club.
- She may pass a stall again and walk a lane again, as long as the rule holds. Two stalls can be joined by several lanes.

Write `quickestWalk(n, u, v, w, c)` (in Python and C: `quickest_walk`) that returns the number of minutes.
