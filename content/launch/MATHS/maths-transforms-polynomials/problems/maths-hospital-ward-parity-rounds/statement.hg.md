Lucknow ka ek hospital apne ward ke liye har din ek code number rakhta hai. Din `0` ka number `f0` hai. Saare numbers **modulo** `p = 998244353` rakhe jaate hain (`p` se divide karne ke baad ka remainder).

Har din `i` (`1` se `n`) ke liye pehle saare pichhle dinon ke follow-ups jodo:

`r = g[1]·f[i-1] + g[2]·f[i-2] + … + g[i]·f[0]`, modulo `p` (`0` se `p-1` ki value).

Phir ward `r` ko dekhta hai. **`r` even ho to `f[i] = r + e[i]`. `r` odd ho to `f[i] = r · e[i]`.** Dono modulo `p` liye jaate hain.

**`f[0], f[1], …, f[n]` nikaalo.**

Function `wardCounts(f0, g, e)` likho (Python me: `ward_counts`). Yahan `g` aur `e` me `n+1` jagah hain aur jagah `0` use nahi hoti. Ye `n+1` numbers lautata hai. C me `ward_counts(n, f0, g, e, f)` `f` bharta hai.
