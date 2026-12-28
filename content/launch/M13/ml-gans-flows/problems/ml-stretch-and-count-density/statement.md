Ink is spread on a cloth as a standard Gaussian: a point $z \in \mathbb{R}^d$ has density $(2\pi)^{-d/2} \exp(-\|z\|^2 / 2)$. The cloth then goes through a stack of layers, **first layer first**, and every point $z$ ends at some place $x$. Where the cloth is stretched the ink gets thinner, where it is squeezed the ink gets thicker.

One layer takes a point $h$ to a point $y$, both with $d$ numbers:

- `("affine", A, b)`: $y = A h + b$, with an invertible matrix `A` of shape `(d, d)` and `b` of shape `(d,)`
- `("leaky", s)`: for each coordinate $j$, $y_j = h_j$ when $h_j \ge 0$ and $y_j = s \cdot h_j$ when $h_j < 0$, with a number $s > 0$
- `("permute", p)`: $y_j = h_{p_j}$, where `p` of shape `(d,)` holds each of 0 to $d - 1$ once

**Write `log_density(X, layers)`.** `X` has shape `(n, d)`: each row is a place $x$ on the **finished** cloth. `layers` is the list of tuples in the order in which the cloth met them. Return an array of shape `(n,)` with the natural logarithm of the ink's density at each row. Do not change the inputs.

The determinant of a matrix `A` may be far too large or too small for a float, although its logarithm is an ordinary number.
