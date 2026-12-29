For each station's count table, return five entropies.

Table rows are weather kinds $X$, columns static levels $Y$. Divide by the table total to get $p(x, y)$; $p(x)$ is the row sum, $p(y)$ the column sum. **Entropy** (bits) of a list of shares is the sum of $p \log_2 \frac{1}{p}$ over shares above 0.

- $H(X, Y)$: all cells together.
- $H(X)$, $H(Y)$: row and column shares.
- $H(Y \mid X)$: entropy inside each row (row over its own sum), averaged with row shares:

$$H(Y \mid X) = \sum_{x:\ p(x) > 0} p(x) \sum_{y:\ p(x, y) > 0} \frac{p(x, y)}{p(x)} \log_2 \frac{p(x)}{p(x, y)}$$

- $H(X \mid Y)$: the same with columns in place of rows.

**Write `five_entropies(T)`.** `T` is a whole number array `(s, r, c)`: stations, weather kinds, static levels.

**Return a float array `(s, 5)`** with $H(X,Y)$, $H(X)$, $H(Y)$, $H(Y \mid X)$, $H(X \mid Y)$ per station, in this order. An all-0 row or column adds nothing. Do not change the input.

The surrounding program reads the cases and prints the results.
