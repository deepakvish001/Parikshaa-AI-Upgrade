In an X-ray room a network learns small stencils that mark cracks in bones. A layer slides its stencils over a batch of pictures. To improve a stencil we must know how fast the loss changes with each of its numbers.

The pictures `x` have the shape `(N, C, H, W)`: pictures, channels, rows, columns. The kernel `w` has the shape `(O, C, kh, kw)`: output channels, input channels, rows, columns. There is one bias for each output channel. First `p` rows or columns of zeros are put on all four sides of each picture; call this `X`. The kernel moves `s` places at a time in both directions and is **not** flipped:

$$y[n, o, i, j] = \text{bias}[o] + \sum_{c, a, b} w[o, c, a, b] \cdot X[n, c, s \cdot i + a, s \cdot j + b]$$

The result has $Ho = \lfloor (H + 2p - kh)/s \rfloor + 1$ rows and $Wo = \lfloor (W + 2p - kw)/s \rfloor + 1$ columns. When the step does not fit, the last rows or columns of `X` are never read.

The loss $L$ is one number for the whole batch. Later layers give you $g = \partial L / \partial y$ of shape `(N, O, Ho, Wo)`.

**Write `stencil_gradients(x, w, g, s, p)`.** Return three arrays:

- `dw` $= \partial L / \partial w$, with the shape of `w`;
- `db` $= \partial L / \partial \text{bias}$, with the shape `(O,)`;
- `dx` $= \partial L / \partial x$, with the shape of `x`, without the padding. A place that is never read gets 0.

Take sums, not means, over the batch. The values of the bias are not given, because no answer depends on them. Do not change the inputs.

The program around your function reads the cases and prints the results.
