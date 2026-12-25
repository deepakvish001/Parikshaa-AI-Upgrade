A village festival has `k` items, numbered `0` to `k-1`. A **set of items** is written as a number `s` from `0` to `2^k - 1`: item `i` is in the set when bit `i` of `s` is 1.

Two stalls, run by Asha and Bala, share a set of items `s`. Every item of `s` goes to exactly one of the two stalls. Asha can arrange her stall with set `t` in `a[t]` ways, and Bala can arrange his with set `u` in `b[u]` ways. A split is **fair** when the two stalls get numbers of items that differ by at most `d`.

**For every set `s`, find the total number of ways over all fair splits of `s`**: the sum of `a[t] * b[u]` over all `t` and `u` that share no item, together make `s`, and whose sizes differ by at most `d`. Print every total modulo `998244353`.

Write the function `fairSplit(k, d, a, b)` (in Python and C: `fair_split`) that returns the `2^k` totals.
