Repair elastic net training by proximal gradient steps. The penalty on the size of each weight should push useless weights to exactly 0, and the one on squares keeps similar weights together.

$$C(w) = \frac{1}{2n} \|y - Xw\|^2 + a \sum_{j=1}^{d} |w_j| + \frac{b}{2} \sum_{j=1}^{d} w_j^2, \qquad a = \lambda m, \quad b = \lambda (1 - m)$$

$X$ has a row per match, $y$ the runs, $w$ the $d$ weights, $n$ rows, $\lambda$ is `lam` and $m$ is `mix`, from 0 to 1. Start with all weights 0 and repeat `steps` times, with step size $s$ = `step`:

1. Look only at the first part of $C$, the error. Move from $w$ against its slope, $s$ times the slope. Call the point $v$.
2. The new $w$ is the point $u$ that makes $\frac{1}{2s} \|u - v\|^2 + a \sum_j |u_j| + \frac{b}{2} \sum_j u_j^2$ smallest.

The program does not do this:

- With `lam = 0` every answer is right.
- With a penalty, useless weights come back as small numbers such as `0.0031`. Almost no weight is exactly 0.
- After thousands of steps a good program gives the same weights for `step = 0.1` and `step = 0.01`. This one gives very different ones, and with a small step learns nearly nothing.

**Repair `train_two_penalties(X, y, lam, mix, step, steps)`.** `X` has shape `(n, d)`, `y` shape `(n,)`. **Return the weights** after exactly `steps` repeats, shape `(d,)`. Do not change the inputs.
