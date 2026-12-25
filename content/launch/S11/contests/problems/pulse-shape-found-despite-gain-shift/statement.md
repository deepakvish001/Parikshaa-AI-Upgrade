A radio dish at the asteroid defence centre records `n` readings `s`. The scientists search for a known pulse, given as `m` values `t`. Some values of the pulse were lost: they are written as `0` and can stand for any reading.

The receiver drifts, so the whole pulse can arrive raised or lowered by the same unknown amount. The pulse **appears at start** `d` if there is one integer `c` (it may be negative or zero) such that `s[d + i] = t[i] + c` for every position `i` with `t[i] ≠ 0`. Positions are counted from `0` here, and each start may have its own `c`.

**Find every start at which the pulse appears.** Report starts counted from `1`, that is `d + 1`, in increasing order.

Write the function `findPulse(s, t)` (in Python and C: `find_pulse`) that returns these starts.
