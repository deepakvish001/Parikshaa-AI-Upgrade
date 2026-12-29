`n` fields need water from a single pump; field `i` needs `t[i]` minutes. Split the fields into exactly `k` non-empty **shifts**. Any fields may share a shift; they need not be neighbours.

A shift lasts the **sum** of its fields' minutes, and every field of the shift has its own guard who **stays for the whole shift**. So a shift of `3` fields lasting `10` minutes costs `30` guard-minutes.

**Find the smallest total number of guard-minutes over all shifts.**

Write the function `leastGuard(n, k, t)` (in Python and C: `least_guard`) that returns it.
