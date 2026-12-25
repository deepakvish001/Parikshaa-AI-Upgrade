A farm has `n` fields. Field `i` needs `t[i]` minutes of water from the single pump. The farmer must split the fields into exactly `k` non-empty **shifts**. Any fields may share a shift, they need not be neighbours.

In a shift the pump waters its fields one after another, so the shift lasts the **sum** of their minutes. Every field of the shift has its own guard, and **each guard stays for the whole shift**. A shift with `3` fields that lasts `10` minutes therefore costs `30` guard-minutes.

**Find the smallest total number of guard-minutes over all shifts.**

Write the function `leastGuard(n, k, t)` (in Python and C: `least_guard`) that returns it.
