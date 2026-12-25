A farm in Nashik has one row of `n` beds, numbered `0` to `n-1`. Bed `i` holds `f[i]` units of extra water. A sprinkler bar is `m` beds wide and has a fixed pattern `g[0..m-1]`. When it is run **once** at start bed `s` (from `0` to `n-m`) with strength `x`, every bed `s+j` loses `x·g[j]` units, for all `j < m`. All values are kept **modulo** `p = 998244353` (only the remainder after dividing by `p`), so a strength may be any number from `0` to `p-1`.

The farmer picks one strength for every start bed. The strengths must make the **first `L` beds** and the **last `n-m+1-L` beds** exactly `0`.

**Find what stays in the other `m-1` beds, the beds `L` to `L+m-2`.** `g[0]` and `g[m-1]` are not `0`, so the answer always exists and is unique.

Write the function `leftOver(f, g, L)` (in Python: `left_over`) that returns these `m-1` values. In C it is `left_over(n, m, L, f, g, out)` and fills `out`.
