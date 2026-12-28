Many radio stations keep a log. Each hour they write the kind of weather $X$ and the level of static noise $Y$. For every station we have a table of counts: one **row** for each kind of weather, one **column** for each level of static.

Divide a station's table by its own total to get shares $p(x, y)$. The share of weather $x$ alone, $p(x)$, is the sum of its row; $p(y)$ is the sum of its column. The **entropy** of a list of shares, in bits, is the sum of $p \log_2 \frac{1}{p}$ over the shares above 0.

- $H(X, Y)$ is the entropy of all the cells of the table together.
- $H(X)$ is the entropy of the row shares, $H(Y)$ that of the column shares.
- $H(Y \mid X)$ is what is still unknown about the static when the weather is known: the entropy inside each row (the row divided by its own sum), averaged with the row shares as weights.

$$H(Y \mid X) = \sum_{x:\ p(x) > 0} p(x) \sum_{y:\ p(x, y) > 0} \frac{p(x, y)}{p(x)} \log_2 \frac{p(x)}{p(x, y)}$$

- $H(X \mid Y)$ is the same with columns in place of rows: the weather when the static is known.

**Write `five_entropies(T)`.** `T` is a whole number array of shape `(s, r, c)`: stations, kinds of weather, levels of static. Return a float array of shape `(s, 5)` with $H(X,Y)$, $H(X)$, $H(Y)$, $H(Y \mid X)$, $H(X \mid Y)$ of every station, in this order. A row or a column of a table can be all 0: it adds nothing. Do not change the input.

The program around your function reads the cases and prints the results.
