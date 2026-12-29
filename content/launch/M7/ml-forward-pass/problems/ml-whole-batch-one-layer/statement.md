Compute one dense layer with ReLU for a batch, and also for a single row without a batch.

`X` `(n, d_in)`, `W` `(d_in, d_out)` (column `j` is neuron `j`), `b` `(d_out,)`:

$$Z = X W + b, \qquad A = \max(0, Z)$$

$XW$ is the matrix product; the maximum is taken number by number. This is ReLU: it keeps positive numbers and turns negative ones into 0.

**Write `dense_relu(X, W, b)`** that **returns `A`** of shape `(n, d_out)`.

If one row comes alone, `X` has shape `(d_in,)`: return shape `(d_out,)`. A batch of one row has shape `(1, d_in)` and must give `(1, d_out)`. Do not change the inputs.
