On a hill farm we note a few numbers about each seedling and whether it lived ($y_i = 1$) or not ($y_i = 0$). Row $x_i$ holds the numbers of seedling $i$. A weight vector $w$ gives it the score $z_i = x_i \cdot w$ and the chance to live $p_i = 1 / (1 + e^{-z_i})$. The loss adds up all rows and holds the weights small:

$$L(w) = \sum_{i=1}^{n} \left( \log(1 + e^{z_i}) - y_i z_i \right) + \frac{\lambda}{2} \|w\|^2$$

`log` is the natural logarithm and $\lambda > 0$ is `lam`. We do not want hundreds of small steps. At the present $w$ we build the bowl that has the same height, the same slopes $g$ and the same table of second derivatives $H$ as $L$, and jump straight to the lowest point of that bowl. The jump $s$ comes from a system of equations:

$$w_{\text{new}} = w + s, \quad H s = -g$$

The starter holds a program for this. It is **wrong**:

- For one row with the single number 1, label 1 and `lam = 1`, one step by hand gives $w = 0.4$. The program gives $1$.
- When there are more columns than rows it stops with an error, or the weights are huge.
- On farms with large numbers in the rows some of the losses print as `inf` or `nan`, though the true loss is an ordinary number.

**Repair `fit_odds(X, y, lam, steps)`.** `X` has shape `(n, d)`, `y` has shape `(n,)` and holds 0 and 1. Start at $w = 0$ and make exactly `steps` full jumps, even if a jump makes the loss larger. Return the final `w`, shape `(d,)`, and an array of `steps + 1` losses: $L$ at the start and after each jump. Do not change the inputs.

The program around your function reads the cases and prints the results.
