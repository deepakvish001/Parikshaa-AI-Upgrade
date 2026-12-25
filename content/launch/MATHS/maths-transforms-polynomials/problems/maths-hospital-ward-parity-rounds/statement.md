A hospital in Lucknow keeps a code number for its ward every day. Day `0` has the number `f0`. All numbers are kept **modulo** `p = 998244353` (only the remainder after dividing by `p`).

For every day `i` from `1` to `n`, first add up the follow-ups from all earlier days:

`r = g[1]·f[i-1] + g[2]·f[i-2] + … + g[i]·f[0]`, taken modulo `p` (a value from `0` to `p-1`).

Then the ward looks at `r`. **If `r` is even, `f[i] = r + e[i]`. If `r` is odd, `f[i] = r · e[i]`.** Both are taken modulo `p`.

**Find `f[0], f[1], …, f[n]`.**

Write the function `wardCounts(f0, g, e)` (in Python: `ward_counts`). Here `g` and `e` have `n+1` places and place `0` is unused. It returns the `n+1` numbers. In C it is `ward_counts(n, f0, g, e, f)` and fills `f`.
