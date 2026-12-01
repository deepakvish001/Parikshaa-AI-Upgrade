The Salar Jung Museum in Hyderabad keeps its Clock Room watched all the time. The duty register has `n` **shifts**. A shift is three numbers `g l r`: guard number `g` is in the room from minute `l` until minute `r`. The guard is there during minute `l` and has left at the moment minute `r` starts. A guard can have several shifts. Two shifts of the same guard never overlap, but one can start exactly when the guard's previous shift ends.

The museum pays an extra allowance for **solo duty**: time when **exactly one** guard is in the room. Time with nobody in the room, or with two or more guards, is not solo duty.

The accounts office wants three things:

- the **total** solo duty time of the day;
- the guard with the **most** solo duty time, and that time. If several guards have the same most, take the smallest guard number. If there is no solo duty at all, print `-1 0` for this part;
- the **longest solo stretch**: the longest unbroken time during which one and the same guard is alone. If a guard's shift ends at minute `x` and the same guard's next shift starts at minute `x`, the guard never left, so the stretch goes on. If guard `A` hands over to guard `B` at minute `x`, the stretch of `A` ends there and a new one starts for `B`.

**Print the total solo time, the best guard and that guard's solo time, and the longest solo stretch, on one line.**

Write the function `soloDuty(shifts)` (in Python and C: `solo_duty`) that returns these four numbers. Checking every shift for every piece of time is too slow for `3 · 10^4` shifts.
