A canal has `m` gates, numbered `0` to `m - 1`, all **closed** at the start. There are `n` levers; pulling lever `i` **flips** every gate `j` whose bit `j` is `1` in `a[i]`. **Exactly `k` pulls** are made, and **the same lever is never pulled twice in a row**.

**For each target number `t` asked, count the different sequences of `k` pulls after which the open gates are exactly the bits of `t`, modulo 998244353.**

Two levers with equal numbers are still different levers. A lever may flip no gate at all.

Write the function `leverWays(m, k, a, t)` (in Python and C: `lever_ways`) that returns the counts in the order of the targets.
