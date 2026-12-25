`n` ships pass an island one after another, and ship `i` shows the signal number `a[i]`. The harbour master picks a secret **key** `x`, a whole number from `0` to `2^30 - 1`, and writes `b[i] = a[i] XOR x` in his log.

A **fall** in the log is a place where an entry is larger than the next one: `b[i] > b[i+1]`. A key is **calm** if the log made with it has **at most `k` falls**.

**Find the `m`-th smallest calm key.** If there are fewer than `m` calm keys, answer `-1`.

Write the function `mthKey(a, k, m)` (in Python and C: `mth_key`) that returns it.
