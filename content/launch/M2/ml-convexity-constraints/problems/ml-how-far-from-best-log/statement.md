For each saved weight row, report its Lasso cost, the best lower bound so far and the gap between them.

The cost of weights `w` is

$$P(w) = \frac{1}{2}\|y - Xw\|^2 + \text{lam} \sum_j |w_j|$$

A row `z` of `n` numbers is **allowed** when for every column $x_j$ of `X`

$$|x_j \cdot z| \le \text{lam}$$

For every allowed `z` and every `w`,

$$D(z) = y \cdot z - \frac{1}{2}\|z\|^2 \le P(w)$$

so $D(z)$ is a floor under the best cost. For saved row `k`, let $r = y - Xw$ and look only at multiples $z = s \cdot r$, with `s` any real number, also negative. The largest $D(z)$ among the allowed ones is the floor of row `k`.

A floor once found stays true. So for row `k` report:

1. the cost $P(w)$ of row `k`;
2. the best floor among rows `0` to `k`;
3. the first minus the second: the best cost is at most this far away.

**Write `gap_log(X, y, lam, W)`.** `X` has shape `(n, d)`, `y` `(n,)`, `W` `(K, d)`, one saved row each, and `lam` is above 0.

**Return a float array of shape `(K, 3)`.** If $r$ is all 0, the only multiple is $z = 0$, with floor 0. Work out the best `s` by hand. Do not change the inputs.
