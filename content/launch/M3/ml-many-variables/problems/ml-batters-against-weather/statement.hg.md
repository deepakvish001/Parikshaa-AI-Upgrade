`X` ke har column ka `Y` ke har column ke saath Pearson correlation, -1 se 1 tak, lautao.

`X` me har batter ka ek column (har match ke runs), `Y` me har weather reading ka ek column, same `n` matches par. Column $x$ aur $y$, means $\bar{x}$, $\bar{y}$ ke saath:

$$r = \frac{\sum_{k} (x_k - \bar{x})(y_k - \bar{y})}{\sqrt{\sum_{k} (x_k - \bar{x})^2} \cdot \sqrt{\sum_{k} (y_k - \bar{y})^2}}$$

**`match_strength(X, Y)` likho.** `X` `n` by `p`, `Y` `n` by `q`, 2-D float arrays.

**`p` by `q` array return karo:** row $i$, column $j$ me batter $i$ aur reading $j$ ka $r$. Jis column ki `n` values sab barabar hon uske saare $r$ `0`. Inputs ko mat badalna.

Aas paas ka program cases padhta hai aur results print karta hai.
