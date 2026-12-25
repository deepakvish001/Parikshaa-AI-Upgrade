A canal has `m` gates, numbered `0` to `m - 1`. All gates start **closed**. In the pump house there are `n` levers. Lever `i` is a number `a[i]`: pulling it **flips** (open to closed, closed to open) every gate `j` whose bit `j` is `1` in `a[i]`.

The watchman makes **exactly `k` pulls**. He never pulls **the same lever twice in a row**, because it gets stuck. Two levers with equal numbers are still different levers. A lever may flip no gate at all.

**For each target number `t` asked, count the different sequences of `k` pulls after which the open gates are exactly the bits of `t`.** Give each count **modulo 998244353**.

Write the function `leverWays(m, k, a, t)` (in Python and C: `lever_ways`) that returns the counts in the order of the targets.
