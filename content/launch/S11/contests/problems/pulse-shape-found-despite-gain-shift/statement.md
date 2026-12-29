You have `n` readings `s` and a pulse of `m` values `t`. A value `0` in the pulse was lost and can stand for any reading.

The pulse **appears at start** `d` if there is one integer `c` (negative or zero is fine) such that `s[d + i] = t[i] + c` for every position `i` with `t[i] ≠ 0`. Positions are counted from `0` here, and each start may have its own `c`.

**Find every start at which the pulse appears.** Report starts counted from `1`, that is `d + 1`, in increasing order.

Write the function `findPulse(s, t)` (in Python and C: `find_pulse`) that returns these starts.
