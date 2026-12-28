A water board predicts the level of `n` tanks from `d` readings. The weights `w` should make this cost small:

$$P(w) = \frac{1}{2}\|y - Xw\|^2 + \text{lam} \sum_j |w_j|$$

A training run saved its weights `K` times. Nobody knows the best cost, but we want to say for sure how far each saved row can be from it. This fact helps: call a row `z` of `n` numbers **allowed** when for every column $x_j$ of `X`

$$|x_j \cdot z| \le \text{lam}$$

For every allowed `z` and every `w`,

$$D(z) = y \cdot z - \frac{1}{2}\|z\|^2 \le P(w)$$

So each allowed `z` gives a floor under the best cost. A good `z` is close to the miss of good weights. For saved row `k`, let $r = y - Xw$ be its miss and look only at the multiples $z = s \cdot r$, where `s` is any real number, also a negative one. Among the allowed ones take the largest $D(z)$. This is the floor of row `k`.

A floor once found stays true. So the log shows for row `k`:

1. the cost $P(w)$ of row `k`,
2. the best floor among the rows `0` to `k`,
3. the first number minus the second one: the best cost is at most this far away.

**Write `gap_log(X, y, lam, W)`.** `X` has shape `(n, d)`, `y` shape `(n,)`, `W` shape `(K, d)` with one saved row of weights in each row, and `lam` is above 0. Return a float array of shape `(K, 3)`. If $r$ is all 0, the only multiple is $z = 0$, with floor 0. Work out the best `s` by hand and code it. Do not change the inputs.
