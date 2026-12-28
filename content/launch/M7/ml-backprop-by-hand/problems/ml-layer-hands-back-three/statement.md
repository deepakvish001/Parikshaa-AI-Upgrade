Every row of `X` describes one sweet box with `d_in` numbers. A layer of a network turns it into `d_out` scores:

$$Z = X W + b$$

Here `X` has the shape `(n, d_in)`, one row per box, `W` has the shape `(d_in, d_out)`, `b` has the shape `(d_out,)` and is added to every row, and `Z` has the shape `(n, d_out)`.

One single number $L$, the loss, is worked out later from all of `Z`. The later layers have already sent back `G`, of the same shape as `Z`: $G_{rj} = \frac{\partial L}{\partial Z_{rj}}$ says how fast $L$ grows when the score $Z_{rj}$ grows. Whatever $L$ does with the rows (a sum, a mean) is **already inside** `G`.

**Write `hand_back(X, W, G)`.** Return three arrays, the gradients of $L$ for everything that went into the layer:

- `dW`, shape `(d_in, d_out)`, with $\frac{\partial L}{\partial W_{ij}}$
- `db`, shape `(d_out,)`, with $\frac{\partial L}{\partial b_j}$
- `dX`, shape `(n, d_in)`, with $\frac{\partial L}{\partial X_{ri}}$

The bias `b` is not passed in, because its values do not change any of the answers.

The program around your function reads the cases and prints the results.
