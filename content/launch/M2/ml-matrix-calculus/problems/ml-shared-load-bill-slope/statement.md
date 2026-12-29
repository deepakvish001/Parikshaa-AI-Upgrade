For each day, return the value of a quadratic function and its gradient.

`d` machines: $x_i$ is how many hours machine $i$ ran above usual (negative if below). The extra bill is

$$f(x) = \sum_{i}\sum_{j} A_{ij}\, x_i\, x_j + \sum_i b_i\, x_i$$

$A_{ij}$ and $A_{ji}$ can differ; $b_i$ is the price of one hour of machine $i$.

**Write `bill_and_slope(X, A, b)`.** `X` is a float array of shape `(n, d)`, one day per row; `A` `(d, d)`, `b` `(d,)`.

**Return two arrays:**

- the bills, shape `(n,)`: $f(x)$ of each day;
- the slopes, shape `(n, d)`: row $r$, column $k$ is $\partial f / \partial x_k$ at day $r$.

Do not change the inputs. There can be 20000 days, so an `(n, n)` array does not fit in memory. The surrounding program reads the cases and prints the results.
