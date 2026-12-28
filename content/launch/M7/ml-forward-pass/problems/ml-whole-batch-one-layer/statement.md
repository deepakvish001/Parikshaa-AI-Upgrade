At Meenal's sweet shop a small network checks boxes of laddoos. Each box gives `d_in` measurements, and one layer of `d_out` neurons looks at all of them.

The input `X` has shape `(n, d_in)`, one row per box. Such a group of rows is called a **batch**. The weights `W` have shape `(d_in, d_out)`: column `j` belongs to neuron `j`. The bias `b` has shape `(d_out,)`, one number per neuron. The layer works out

$$Z = X W + b, \qquad A = \max(0, Z)$$

where $XW$ is the matrix product and the maximum is taken for each number on its own. This $\max(0, z)$ is the function ReLU: it keeps positive numbers and turns negative ones into 0.

**Write `dense_relu(X, W, b)`** that returns `A` of shape `(n, d_out)`.

Sometimes one box comes alone, without a batch: then `X` has shape `(d_in,)`. In that case return shape `(d_out,)`. A batch that holds one box has shape `(1, d_in)` and must give `(1, d_out)`. Do not change the inputs.

The program around your function reads the cases and prints the shape and the numbers of what you return.
