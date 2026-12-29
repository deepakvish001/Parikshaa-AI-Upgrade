Return the weighted logistic loss, its gradient, and the Hessian-vector product for every direction in `V`.

Record $i$ has `d` numbers $x_i$, label $y_i$ (`1` or `-1`) and count $c_i$ (can be 0). With weights $w$:

$$F(w) = \frac{\sum_i c_i \log\left(1 + e^{-y_i \, x_i \cdot w}\right)}{\sum_i c_i} + \frac{\lambda}{2} \|w\|^2$$

Natural log. $g(w)$ is the gradient of $F$. For a direction $v$:

$$h(v) = \lim_{\epsilon \to 0} \frac{g(w + \epsilon v) - g(w)}{\epsilon}$$

**Write `loss_slope_bend(X, y, c, w, V, lam)`.** `X` `(n, d)`, `y` and `c` `(n,)`, `w` `(d,)`, `V` `(k, d)` with one direction per row; `lam` is $\lambda$.

**Return three things:**

- the number $F(w)$;
- the gradient $g(w)$, shape `(d,)`;
- an array of shape `(k, d)` whose row $r$ is $h(v)$ for row $r$ of `V`.

Use exact formulas, not a small $\epsilon$. $x_i \cdot w$ can be in the thousands, either side of 0. In one test `d` is 12000, in another `n` is 12000: a square table of that size needs 1.15 GB, more than your memory. Do not change the inputs.
