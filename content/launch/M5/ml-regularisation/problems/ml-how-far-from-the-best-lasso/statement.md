A company sells ready-made weights for a model and says: "These are nearly the best possible." You cannot see how they were made, and training again would take a night. But a good certificate can be checked in a moment.

For $n$ rows and a price $\lambda > 0$, the cost of weights $w$ is

$$C(w) = \frac{1}{2n} \|y - Xw\|^2 + \lambda \sum_{j=1}^{d} |w_j|$$

A vector $u$ with $n$ numbers is **allowed** if $|x_j \cdot u| \le n \lambda$ for **every** column $x_j$ of $X$. For an allowed $u$ let

$$B(u) = \frac{1}{n} \, y \cdot u - \frac{1}{2n} \|u\|^2$$

Here is the useful fact: $B(u) \le C(w')$ for every allowed $u$ and **all** weights $w'$, even the best ones. So if you find an allowed $u$ with $B(u)$ close to $C(w)$, then $w$ is close to the best cost, whoever made it.

A good place to look is the leftover $r = y - Xw$. But $r$ itself is often not allowed, so look at all its multiples: $u = c \, r$ for any real number $c$, also a negative one.

**Write `certify(X, y, lam, W)`.** `X` has shape `(n, d)`, `y` has shape `(n,)`, and `W` has shape `(m, d)`: each row is one offer of weights. Return an array of shape `(m, 3)` with three numbers for each offer:

- its cost $C(w)$,
- its bound: the **largest** $B(c \, r)$ over all $c$ for which $c \, r$ is allowed,
- its gap: cost minus bound.

If $\|r\|^2 \le 0.000000000001$, treat the leftover as 0; then the bound is 0. Do not change the inputs.

The program around your function reads the cases and prints the results.
