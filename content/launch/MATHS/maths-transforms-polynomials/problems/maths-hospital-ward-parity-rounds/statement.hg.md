`f[0] = f0`, aur saare numbers **modulo** `p = 998244353` hain. `1` se `n` tak har `i` ke liye:

`r = g[1]·f[i-1] + g[2]·f[i-2] + … + g[i]·f[0]`, modulo `p` (`0` se `p-1` ki value).

**`r` even ho to `f[i] = r + e[i]`. `r` odd ho to `f[i] = r · e[i]`.** Dono modulo `p`.

**`f[0], f[1], …, f[n]` nikalo.**

Function `wardCounts(f0, g, e)` likho (Python me: `ward_counts`). `g` aur `e` me `n+1` jagah hain aur jagah `0` use nahi hoti. Ye `n+1` numbers lautata hai. C me `ward_counts(n, f0, g, e, f)` `f` bharta hai.
