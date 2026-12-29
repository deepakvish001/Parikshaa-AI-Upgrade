Size `n ≥ 1` wale job me `n^c` units kaam hai, phir wo `floor(n / b)` size ke `a` jobs me toot-ta hai, jo yahi karte hain. Size `0` ka job muft hai aur nahi toot-ta.

`a = 2`, `b = 2`, `c = 1`, `n = 5` par: size 5 ka kharch 5 aur size 2 ke do jobs; har ek ka 2 aur size 1 ke do; unme se har ek ka 1. Total `5 + 2 · 2 + 4 · 1 = 13`.

**`t` sawaal `a b c n` me se har ek ke liye poore tree ka kul kaam, modulo `1000000007`, print karo.**

Recursive function `treeCost(a, b, c, n)` likho (Python aur C me: `tree_cost`). `a = 8`, `b = 10`, `n = 10^18` par sirf neeche wale level me `8^18` jobs hain, isliye har job par nahi ja sakte. Par ek job ke saare bachchon ka size **same** hai, yaani kharch bhi.

`n` ko 64-bit number me rakho (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`). Bade numbers guna karne se pehle modulo lo: `n = 10^18` par `n · n` 64 bits me nahi aata.
