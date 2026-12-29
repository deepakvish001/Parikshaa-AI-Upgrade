Har station ki count table ke liye paanch entropies lautao.

Table ki rows weather kinds $X$, columns static levels $Y$. Table total se divide karke $p(x, y)$; $p(x)$ row sum, $p(y)$ column sum. Shares ki list ki **entropy** (bits) 0 se upar wale shares par $p \log_2 \frac{1}{p}$ ka jod.

- $H(X, Y)$: saare cells saath.
- $H(X)$, $H(Y)$: row aur column shares.
- $H(Y \mid X)$: har row ke andar ki entropy (row ko uske sum se divide), row shares se average:

$$H(Y \mid X) = \sum_{x:\ p(x) > 0} p(x) \sum_{y:\ p(x, y) > 0} \frac{p(x, y)}{p(x)} \log_2 \frac{p(x)}{p(x, y)}$$

- $H(X \mid Y)$: wahi, rows ki jagah columns.

**`five_entropies(T)` likho.** `T` `(s, r, c)` poore numbers ka array: stations, weather kinds, static levels.

**`(s, 5)` float array return karo**, har station ke $H(X,Y)$, $H(X)$, $H(Y)$, $H(Y \mid X)$, $H(X \mid Y)$ isi order me. Poori 0 row ya column kuch nahi jodti. Input ko mat badalna.

Aas paas ka program cases padhta hai aur results print karta hai.
