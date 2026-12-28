A library guesses which books will come back late. Record $i$ has `d` numbers $x_i$ and a label $y_i$, which is `1` for late and `-1` for on time. The same record was seen $c_i$ times ($c_i$ can be 0). With weights $w$ the loss is

$$F(w) = \frac{\sum_i c_i \log\left(1 + e^{-y_i \, x_i \cdot w}\right)}{\sum_i c_i} + \frac{\lambda}{2} \|w\|^2$$

The log is the natural one. Let $g(w)$ be the slope of $F$: `d` numbers, one for each weight. A smart training step also wants to know how the slope itself changes. If the weights start to move in the direction $v$, then the slope starts to change by

$$h(v) = \lim_{\epsilon \to 0} \frac{g(w + \epsilon v) - g(w)}{\epsilon}$$

which is again `d` numbers.

**Write `loss_slope_bend(X, y, c, w, V, lam)`.** The shapes are `X` `(n, d)`, `y` and `c` `(n,)`, `w` `(d,)` and `V` `(k, d)`, with one direction in each row; `lam` is $\lambda$. Return three things:

- the number $F(w)$;
- the slope $g(w)$, shape `(d,)`;
- an array of shape `(k, d)` whose row $r$ is $h(v)$ for row $r$ of `V`.

Use the exact formulas, not a small $\epsilon$. The products $x_i \cdot w$ can be in the thousands, on both sides of 0. In one test `d` is 12000, in another `n` is 12000: a square table of that size alone needs 1.15 GB, more than your memory. Do not change the inputs.
