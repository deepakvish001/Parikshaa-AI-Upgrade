A number $X$ takes the values $x_1, \dots, x_d$. Value $x_j$ has the weight $w_j$, so its chance is $p_j = w_j / \sum_k w_k$. The **mean** of anything is its average with these chances: $\mathbb{E}[X] = \sum_j p_j x_j$.

Take a curve $f$ that bends upward. You can average first and then apply $f$, or apply $f$ first and then average. The second way never gives less: $\mathbb{E}[f(X)] \ge f(\mathbb{E}[X])$. How much more is it? Find the gap for three curves.

- Square, $f(x) = x^2$: the gap is $g_1 = \mathbb{E}[X^2] - (\mathbb{E}[X])^2$.
- Exponential, $f(x) = e^x$: these numbers can be far too large to store, so the gap is measured after a natural log: $g_2 = \log \mathbb{E}[e^X] - \mathbb{E}[X]$.
- Minus the natural log, $f(x) = -\log x$: the gap is $g_3 = \log(\mathbb{E}[X]) - \mathbb{E}[\log X]$.

**Write `order_gaps(X, w)`.** `X` is a float array of shape `(n, d)`: each row holds the values of one number $X$, and all rows share the same weights. `w` is a float array of length `d` with weights of 0 or more, at least one of them above 0. They need not add up to 1. A value with the weight 0 never happens. Return an array of shape `(n, 3)` with $g_1, g_2, g_3$ of every row.

The values go from 0.01 to 1000000, and the answers must be right for a row of large values that lie close together, too. Do not change the inputs. The program around your function reads the cases and prints the results.
