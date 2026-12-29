A row has `n` beds, numbered `0` to `n-1`; bed `i` holds `f[i]` units of water. A sprinkler bar is `m` beds wide with a fixed pattern `g[0..m-1]`. Running it **once** at start bed `s` (`0` to `n-m`) with strength `x` removes `x·g[j]` units from every bed `s+j`, `j < m`. All values are **modulo** `p = 998244353`, so a strength is any number from `0` to `p-1`.

You pick one strength for every start bed so that the **first `L` beds** and the **last `n-m+1-L` beds** become exactly `0`.

**Find what stays in the other `m-1` beds, `L` to `L+m-2`.** `g[0]` and `g[m-1]` are not `0`, so the answer always exists and is unique.

Write the function `leftOver(f, g, L)` (in Python: `left_over`) that returns these `m-1` values. In C it is `left_over(n, m, L, f, g, out)` and fills `out`.
