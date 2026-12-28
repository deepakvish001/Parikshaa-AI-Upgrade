A coach keeps two tables for the same `n` matches. `X` has one column for each of `p` batters: the runs in each match. `Y` has one column for each of `q` weather readings: heat, damp air, wind and so on. Which batter follows which weather, and how closely?

For a column $x$ of `X` and a column $y$ of `Y`, with means $\bar{x}$ and $\bar{y}$, the answer is a number from -1 to 1 called the **Pearson correlation**:

$$r = \frac{\sum_{k} (x_k - \bar{x})(y_k - \bar{y})}{\sqrt{\sum_{k} (x_k - \bar{x})^2} \cdot \sqrt{\sum_{k} (y_k - \bar{y})^2}}$$

The sums run over the matches $k$. A value of 1 means the points lie exactly on a rising line, -1 on a falling line.

**Write `match_strength(X, Y)`.** `X` is `n` by `p` and `Y` is `n` by `q`, both 2-D float arrays. Return a `p` by `q` array: row $i$, column $j$ holds $r$ for batter $i$ and weather reading $j$. If all `n` values of a column are equal, nothing can be said about it, so every $r$ with that column is `0`. Do not change the inputs.

The program around your function reads the cases and prints the results.
