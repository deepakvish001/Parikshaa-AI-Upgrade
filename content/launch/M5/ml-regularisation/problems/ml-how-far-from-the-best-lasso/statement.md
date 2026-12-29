For given Lasso weights, compute a certificate of how far their cost can be from the best possible, without training.

For $n$ rows and price $\lambda > 0$, the cost of weights $w$ is

$$C(w) = \frac{1}{2n} \|y - Xw\|^2 + \lambda \sum_{j=1}^{d} |w_j|$$

A vector $u$ with $n$ numbers is **allowed** if $|x_j \cdot u| \le n \lambda$ for **every** column $x_j$ of $X$. For an allowed $u$ let

$$B(u) = \frac{1}{n} \, y \cdot u - \frac{1}{2n} \|u\|^2$$

Then $B(u) \le C(w')$ for every allowed $u$ and **all** weights $w'$, even the best ones. Take the leftover $r = y - Xw$ and look at all its multiples $u = cr$, for any real $c$, also negative.

**Write `certify(X, y, lam, W)`.** `X` has shape `(n, d)`, `y` shape `(n,)`, `W` shape `(m, d)`: each row is one offer of weights. **Return an array of shape `(m, 3)`** with, for each offer:

- its cost $C(w)$,
- its bound: the **largest** $B(cr)$ over all $c$ for which $cr$ is allowed,
- its gap: cost minus bound.

If $\|r\|^2 \le 0.000000000001$, treat the leftover as 0; then the bound is 0. Do not change the inputs.
