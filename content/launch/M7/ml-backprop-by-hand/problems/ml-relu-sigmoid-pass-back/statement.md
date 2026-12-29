Given the gradient for an activation's output, return the gradient for its input scores.

- `relu`: $a = \max(0, z)$, slope 0 at exactly $z = 0$
- `sigmoid`: $a = \frac{1}{1 + e^{-z}}$

The **incoming gradient** is $G = \frac{\partial L}{\partial A}$; you need $\frac{\partial L}{\partial Z}$.

**Write `pass_back(name, Z, G)`.** `name` is `"relu"` or `"sigmoid"`. `Z` holds the scores **before** the activation and `G` the incoming gradient, float arrays of shape `(n, m)`. **Return an array** of shape `(n, m)` with the gradient for every score. Scores can be as large as 1000 in size, and the answer must stay a plain number. Do not change the inputs.
