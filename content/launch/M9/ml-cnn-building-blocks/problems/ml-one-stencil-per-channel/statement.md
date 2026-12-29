Run a convolution split into two thin steps, and compare its cost with a normal layer.

Photos have shape $(N, C, H, W)$. First add `pad` zero rows and columns on all sides, giving $P$.

**Step 1: depthwise.** `stencils` is $(C, 1, k_h, k_w)$: each channel has **its own stencil**, moving `stride` $s$ at a time, not flipped, then clipped to the range from 0 to 6:

$$D[n, c, i, j] = \min\left(6, \max\left(0, \sum_{a, b} \text{stencils}[c, 0, a, b] \cdot P[n, c, s i + a, s j + b]\right)\right)$$

**Step 2: pointwise.** `mix` is $(O, C)$, `bias` has $O$ numbers, no clipping:

$$Y[n, o, i, j] = \text{bias}[o] + \sum_{c} \text{mix}[o, c] \cdot D[n, c, i, j]$$

The output has $A = (H + 2 \cdot \text{pad} - k_h)/s$ rounded down, plus 1 rows, and $B = (W + 2 \cdot \text{pad} - k_w)/s$ rounded down, plus 1 columns.

A normal layer has kernels $(O, C, k_h, k_w)$ with the same output shape. Count the weight-times-number multiplications, padding zeros included, bias and clipping not. `share` is the two thin steps' count divided by the normal layer's.

**Write `thin_layer(photos, stencils, mix, bias, stride, pad)`.** Return $Y$, shape $(N, O, A, B)$, and `share`. Stencils always fit. Do not change the inputs.
