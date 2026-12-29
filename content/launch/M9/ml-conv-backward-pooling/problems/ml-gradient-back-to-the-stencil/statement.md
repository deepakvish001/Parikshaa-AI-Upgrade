Compute the gradients of a convolution's kernel, bias and input.

`x` is `(N, C, H, W)`, kernel `w` `(O, C, kh, kw)`, one bias per output channel. Pad `p` zero rows and columns all around, giving `X`. The kernel moves `s` in both directions and is **not** flipped:

$$y[n, o, i, j] = \text{bias}[o] + \sum_{c, a, b} w[o, c, a, b] \cdot X[n, c, s \cdot i + a, s \cdot j + b]$$

The result has $Ho = ⌊(H + 2p - kh)/s⌋ + 1$ rows and $Wo = ⌊(W + 2p - kw)/s⌋ + 1$ columns. When the step does not fit, the last rows or columns are never read.

The loss $L$ is one number for the whole batch, and $g = \partial L / \partial y$ is `(N, O, Ho, Wo)`.

**Write `stencil_gradients(x, w, g, s, p)`.** Return:

- `dw` $= \partial L / \partial w$, shaped like `w`;
- `db` $= \partial L / \partial \text{bias}$, `(O,)`;
- `dx` $= \partial L / \partial x$, shaped like `x`, without padding; a place never read gets 0.

Take sums, not means, over the batch. The bias values are not given, since no answer depends on them. Do not change the inputs.
