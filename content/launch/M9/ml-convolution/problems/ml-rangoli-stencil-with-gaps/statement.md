Run a 2-D convolution with padding of a given value, stride and dilation.

Settings come as pairs (rows, columns):

- **pad** $(p_h, p_w)$: add $p_h$ rows above and below and $p_w$ columns left and right, every added number is `fill`, not 0, and not anything else;
- **stride** $(s_h, s_w)$: how far the stencil moves;
- **dilation** $(d_h, d_w)$: neighbouring weights lie $d_h$ rows or $d_w$ columns apart (1 means side by side).

With padded grid $P$ and weights $K$ of size $k_h \times k_w$, not flipped:

$$Y[r, c] = \sum_{i=0}^{k_h - 1} \sum_{j=0}^{k_w - 1} K[i, j] \cdot P[r s_h + i d_h, \; c s_w + j d_w]$$

for every $r$, $c$ where all weights lie inside $P$. A side of $n$ gives

$$\left⌊\frac{n + 2p - d(k - 1) - 1}{s} \right⌋ + 1$$

values.

**Write `stencil_pass(grid, weights, stride, pad, dilation, fill)`.** `grid`, `weights` are 2-D integer arrays, `fill` a whole number. Return $Y$. The stencil always fits at least once. Do not change the inputs. The largest cases need about 140 million products, so four plain Python loops are too slow.
