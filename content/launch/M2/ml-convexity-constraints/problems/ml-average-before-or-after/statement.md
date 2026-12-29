For each row of values, return how much averaging after `f` exceeds `f` of the average, for three convex functions.

$X$ takes values $x_1, \dots, x_d$ with weights $w_j$, so $p_j = w_j / \sum_k w_k$, and the mean is $\mathbb{E}[X] = \sum_j p_j x_j$. For a convex (upward bending) $f$, $\mathbb{E}[f(X)] \ge f(\mathbb{E}[X])$. The gaps are:

- $f(x) = x^2$: $g_1 = \mathbb{E}[X^2] - (\mathbb{E}[X])^2$.
- $f(x) = e^x$ (too large to store, so take logs): $g_2 = \log \mathbb{E}[e^X] - \mathbb{E}[X]$.
- $f(x) = -\log x$: $g_3 = \log(\mathbb{E}[X]) - \mathbb{E}[\log X]$.

**Write `order_gaps(X, w)`.** `X` is a float array of shape `(n, d)`, one variable per row, all rows sharing the weights. `w` is a float array of length `d` with weights of 0 or more, at least one above 0; they need not add to 1. A value of weight 0 never happens.

**Return an array of shape `(n, 3)` with $g_1, g_2, g_3$ per row.**

Values go from 0.01 to 1000000, and a row of large values lying close together must also come out right. Do not change the inputs. The surrounding program reads the cases and prints the results.
