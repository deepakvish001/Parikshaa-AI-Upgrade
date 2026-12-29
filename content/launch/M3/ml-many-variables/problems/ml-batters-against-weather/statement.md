Return the Pearson correlation, from -1 to 1, of every column of `X` with every column of `Y`.

`X` has one column per batter (runs per match), `Y` one column per weather reading, over the same `n` matches. For a column $x$ and $y$ with means $\bar{x}$, $\bar{y}$:

$$r = \frac{\sum_{k} (x_k - \bar{x})(y_k - \bar{y})}{\sqrt{\sum_{k} (x_k - \bar{x})^2} \cdot \sqrt{\sum_{k} (y_k - \bar{y})^2}}$$

**Write `match_strength(X, Y)`.** `X` is `n` by `p`, `Y` `n` by `q`, 2-D float arrays.

**Return a `p` by `q` array:** row $i$, column $j$ holds $r$ for batter $i$ and reading $j$. A column whose `n` values are all equal gives `0` in every $r$ with it. Do not change the inputs.

The surrounding program reads the cases and prints the results.
