On fest night the campus has `n` stalls, joined by `m` two-way lanes. Lane `i` joins stalls `u_i` and `v_i`, takes `w_i` minutes to walk, and is decorated by club `c_i`.

Meera starts at stall `1` and wants to reach stall `n`, where the stage is. The volunteers have one rule: she **may not walk two lanes of the same club one right after the other**. Her first lane can be of any club.

She may pass a stall again and walk a lane again, as long as the rule holds. Two stalls can be joined by several lanes.

**Find the fewest minutes in which she can reach stall `n`.** If she cannot reach it at all, the answer is `-1`.

Write the function `quickestWalk(n, u, v, w, c)` (in Python and C: `quickest_walk`) that returns the number of minutes.
