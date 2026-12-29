A standard Gaussian $z \in \mathbb{R}^d$, with density $(2\pi)^{-d/2} \exp(-\|z\|^2 / 2)$, passes through a stack of invertible layers to become $x$. Find the log density of given points $x$.

**Write `log_density(X, layers)`.** `X` `(n, d)`: points at the **end**. `layers` is a list of tuples in the order applied, **first layer first**. Each takes $h$ to $y$, both of `d` numbers:

- `("affine", A, b)`: $y = A h + b$, with invertible `A` `(d, d)` and `b` `(d,)`;
- `("leaky", s)`: for each coordinate $j$, $y_j = h_j$ when $h_j \ge 0$, else $y_j = s \cdot h_j$, with $s > 0$;
- `("permute", p)`: $y_j = h_{p_j}$, where `p` `(d,)` holds each of 0 to $d - 1$ once.

**Return an array `(n,)` with the natural log of the density at each row.** Do not change the inputs.

The determinant of `A` may be far too large or small for a float, though its logarithm is an ordinary number.
