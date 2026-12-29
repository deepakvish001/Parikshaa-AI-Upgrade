Repair `fit_odds(X, y, lam, steps)` so that full Newton steps fit a regularised logistic regression correctly.

Row $x_i$ holds the numbers of seedling $i$; $y_i$ is 1 if it lived, else 0. With $z_i = x_i \cdot w$ and $p_i = 1 / (1 + e^{-z_i})$:

$$L(w) = \sum_{i=1}^{n} \left( \log(1 + e^{z_i}) - y_i z_i \right) + \frac{\lambda}{2} \|w\|^2$$

natural `log`, $\lambda > 0$ is `lam`. With gradient $g$ and Hessian $H$ at $w$, each step is

$$w_{\text{new}} = w + s, \quad H s = -g$$

The starter is **wrong**:

- for one row with the single number 1, label 1 and `lam = 1`, one step by hand gives $w = 0.4$; the program gives $1$;
- with more columns than rows it errors, or the weights are huge;
- with large numbers in the rows some losses print `inf` or `nan`, though the true loss is ordinary.

**Repair `fit_odds(X, y, lam, steps)`.** `X` `(n, d)`, `y` `(n,)` of 0 and 1. Start at $w = 0$ and make exactly `steps` full steps, even if the loss grows.

**Return the final `w`, `(d,)`, and `steps + 1` losses:** $L$ at the start and after each step. Do not change the inputs. The surrounding program reads the cases and prints the results.
