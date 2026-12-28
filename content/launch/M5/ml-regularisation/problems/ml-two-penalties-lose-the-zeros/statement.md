**Find the bug.** A cricket coach guesses the runs of a batter from many practice numbers. Most of these numbers are useless, and some say nearly the same thing. So the model pays two penalties: one on the size of each weight, which should push useless weights to exactly 0, and one on the squares, which keeps similar weights together.

$$C(w) = \frac{1}{2n} \|y - Xw\|^2 + a \sum_{j=1}^{d} |w_j| + \frac{b}{2} \sum_{j=1}^{d} w_j^2, \qquad a = \lambda m, \quad b = \lambda (1 - m)$$

Here $X$ has one row a match and one column a practice number, $y$ holds the runs and $w$ the $d$ weights. $n$ is the number of rows, $\lambda$ is `lam`, and $m$ is `mix`, from 0 to 1. The training starts with all weights 0 and repeats this `steps` times, with the step size $s$ = `step`:

1. Look only at the first part of $C$, the error. Move from $w$ against its slope, $s$ times the slope. Call the point you reach $v$.
2. The new $w$ is the point $u$ that makes $\frac{1}{2s} \|u - v\|^2 + a \sum_j |u_j| + \frac{b}{2} \sum_j u_j^2$ the smallest: close to $v$, but with a low penalty.

The coach's program does not do this. He sees the following:

- With `lam = 0` every answer is right.
- With a penalty, useless weights come back as small numbers such as `0.0031`. Almost no weight is exactly 0.
- After thousands of steps a good program gives the same weights for `step = 0.1` and `step = 0.01`. His gives very different ones, and with a small step nearly nothing is learned.

**Repair `train_two_penalties(X, y, lam, mix, step, steps)`.** `X` has shape `(n, d)` and `y` has shape `(n,)`. Return the weights after exactly `steps` repeats, shape `(d,)`. Do not change the inputs.

The starter holds the broken function. You may repair it or write it again. The program around it reads the cases and prints the results, and it has no mistake.
