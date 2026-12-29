Generator ko $k$ designs barabar ginti mein banane chahiye. Naapo ki ek batch kitne designs cover karta hai aur barabar mix se kitna door hai.

**`variety(x, centres, spread, r)` likho.** `x` `(n, d)`: prints. `centres` `(k, d)`: design $j$ ka centre $c_j$. `spread` `(k,)`: uska standard deviation $s_j$. `r` float hai.

1. Har print $x_i$ sabse paas wale centre ke design ka hai (seedhi Euclidean doori); tie: sabse chhota index. Yahan spreads ka koi role nahi.
2. Print **good** hai jab apne design $j$ ke liye $\|x_i - c_j\| \le r \cdot s_j$ ho. Theek line par wala print bhi good hai.
3. Design **covered** hai jab uska kam se kam ek good print ho.
4. Design $j$ ke $g_j$ good prints, kul $G$ good prints aur $p_j = g_j / G$ ho to:

$$\text{KL} = \sum_{j=1}^{k} p_j \log \frac{p_j}{1/k}$$

$p_j = 0$ wala design 0 jodta hai. `log` natural hai. Koi print good na ho to $\log k$ return karo, sabse buri value.

**$G$, covered designs ki ginti, aur KL**, isi order mein return karo. Inputs ko mat badalna.
