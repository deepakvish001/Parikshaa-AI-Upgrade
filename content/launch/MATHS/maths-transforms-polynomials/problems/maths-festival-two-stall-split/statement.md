There are `k` items, `0` to `k-1`. A set of items is a number `s` from `0` to `2^k - 1`: item `i` is in it when bit `i` of `s` is 1. Every item of `s` goes to exactly one of two stalls. Asha can arrange set `t` in `a[t]` ways and Bala set `u` in `b[u]` ways. A split is **fair** when the two item counts differ by at most `d`.

**For every set `s`, find the total number of ways over all its fair splits**: the sum of `a[t] * b[u]` over all `t` and `u` that share no item, together make `s`, and whose sizes differ by at most `d`. Print every total modulo `998244353`.

Write the function `fairSplit(k, d, a, b)` (in Python and C: `fair_split`) that returns the `2^k` totals.
