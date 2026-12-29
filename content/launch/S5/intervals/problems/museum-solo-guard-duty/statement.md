You are given `n` guard shifts for one room. Report the **solo duty**: the time when **exactly one** guard is in the room. Time with no guard, or two or more, does not count.

A shift is three numbers `g l r`: guard number `g` is in the room from minute `l` until minute `r`. The guard is there during minute `l` and has left the moment minute `r` starts. A guard can have several shifts. Two shifts of one guard never overlap, but one can start exactly when the previous one ends.

Find:

- the **total** solo time of the day;
- the guard with the **most** solo time, and that time. On a tie, take the smallest guard number. If there is no solo time at all, this part is `-1 0`;
- the **longest solo stretch**: the longest unbroken time during which one and the same guard is alone. If a guard's shift ends at minute `x` and the same guard's next shift starts at minute `x`, the stretch goes on. If guard `A` hands over to guard `B` at minute `x`, the stretch of `A` ends there and a new one starts for `B`.

**Print the total solo time, the best guard, that guard's solo time, and the longest solo stretch, on one line.**

Write the function `soloDuty(shifts)` (in Python and C: `solo_duty`) that returns these four numbers. Checking every shift for every piece of time is too slow for `3 · 10^4` shifts.
