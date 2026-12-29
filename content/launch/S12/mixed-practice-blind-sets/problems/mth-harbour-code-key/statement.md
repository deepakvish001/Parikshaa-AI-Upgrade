**Find the `m`-th smallest calm key.** If there are fewer than `m` calm keys, answer `-1`.

- There are `n` signal numbers, `a[1]` to `a[n]`.
- A **key** `x` is a whole number from `0` to `2^30 - 1`. It gives the log `b[i] = a[i] XOR x`.
- A **fall** is a place where `b[i] > b[i+1]`.
- A key is **calm** if its log has **at most `k` falls**.

Write the function `mthKey(a, k, m)` (in Python and C: `mth_key`) that returns it.
