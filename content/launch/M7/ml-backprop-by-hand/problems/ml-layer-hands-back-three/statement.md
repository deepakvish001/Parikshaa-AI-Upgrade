Given the gradient of the loss for a linear layer's output, return the gradients for its weights, bias and input.

$$Z = X W + b$$

`X` has shape `(n, d_in)`, `W` `(d_in, d_out)`, `b` `(d_out,)` added to every row, `Z` `(n, d_out)`. The later layers sent back `G`, the shape of `Z`: $G_{rj} = \frac{\partial L}{\partial Z_{rj}}$. Whatever $L$ does with the rows (a sum, a mean) is **already inside** `G`.

**Write `hand_back(X, W, G)`. Return three arrays:**

- `dW`, shape `(d_in, d_out)`: $\frac{\partial L}{\partial W_{ij}}$
- `db`, shape `(d_out,)`: $\frac{\partial L}{\partial b_j}$
- `dX`, shape `(n, d_in)`: $\frac{\partial L}{\partial X_{ri}}$

`b` is not passed in, because its values do not change any of the answers.
