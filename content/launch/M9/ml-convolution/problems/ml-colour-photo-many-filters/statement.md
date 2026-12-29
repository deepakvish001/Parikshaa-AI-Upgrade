Implement a convolution layer with many input channels and filters over a batch of photos.

Photos have shape $(N, C, H, W)$. There are $O$ filters; each is $C$ kernels, so kernels are $(O, C, k_h, k_w)$, and each filter has one bias $b_o$. At one position a filter multiplies each of its kernels with its own channel's block, adds **all** products over all channels, and adds its bias **once**. Kernels are not flipped. With zeros added on every side (`pad`), giving $P$, and stride $s$:

$$Y[n, o, r, c] = b_o + \sum_{m=0}^{C-1} \sum_{i=0}^{k_h - 1} \sum_{j=0}^{k_w - 1} K[o, m, i, j] \cdot P[n, m, r s + i, \; c s + j]$$

The output is $(N, O, A, B)$:

$$A = \left⌊\frac{H + 2 \cdot \text{pad} - k_h}{s} \right⌋ + 1, \quad B = \left⌊\frac{W + 2 \cdot \text{pad} - k_w}{s} \right⌋ + 1$$

**Write `filter_photos(photos, kernels, bias, stride, pad)`.** `photos` and `kernels` are 4-D float arrays, `bias` 1-D of length $O$. Return the 4-D output. Kernels always fit. Do not change the inputs.

The largest case needs about 120 million products, so plain Python loops are too slow.
