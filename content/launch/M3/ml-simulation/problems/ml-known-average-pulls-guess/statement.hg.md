Jin side numbers ke true means pata hain unse average score ka noise ghatao.

Run $i$ me score $y_i$ aur side numbers $x_{ij}$ hain jinke means $m_j$ pata hain. Weights $b$ ke liye corrected score:

$$z_i = y_i - \sum_{j=1}^{k} b_j \, (x_{ij} - m_j)$$

$b$ aisa chuno ki $\sum_i (z_i - \bar z)^2$ sabse chhota ho. Kai same minimum dein to sabse chhote $\sum_j b_j^2$ wala lo. To har run me same column ka weight 0, aur do baar likhe column ka weight barabar bat jaata hai.

**`pull_guess(y, x, m)` likho.** `y` `(n,)`, `x` `(n, k)`, `m` `(k,)`, floats.

**Teen cheezein return karo:**

1. mean $\bar z$;
2. bacha spread, $\sum_i (z_i - \bar z)^2 \,/\, \sum_i (y_i - \bar y)^2$, ya saare scores barabar hon to `1.0`;
3. `k` weights ka array.

Columns ya to exactly jude hain ya saaf nahi. Sabse bade spread ke $10^{-10}$ se chhote spread ko zero maano.
