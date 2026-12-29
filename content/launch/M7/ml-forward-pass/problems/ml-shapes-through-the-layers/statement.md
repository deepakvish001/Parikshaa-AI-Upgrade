Follow the shapes through a chain of layers and find the first layer that does not fit.

- Input `X` has shape `(n, d)`.
- A layer has weights `W` of shape `(d_in, d_out)` and bias `b` of shape `(d_out,)`.
- Its output is $Z = X W + b$ (`Z = X @ W + b`) of shape `(n, d_out)`, the next layer's input.

A layer **fits** when `d_in` equals the number of columns coming into it.

**Write `layer_shapes(n, d, weights)`.** `weights` is a list of pairs `(rows, columns)`, the shapes of each layer's `W`. Go in order and stop at the first that does not fit. **Return two things:**

1. a list of one triple `(length of b, rows of Z, columns of Z)` for each layer before the stop;
2. the number of the layer that does not fit, from 1, or `0` if all fit.
