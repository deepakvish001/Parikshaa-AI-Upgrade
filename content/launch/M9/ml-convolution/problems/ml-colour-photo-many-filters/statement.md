A photo shop sends a pile of photos through one layer of a network. A colour photo is not one table but several of the same size, one for each **channel**: red, green and blue, for example. A deeper layer may have many more channels.

The pile is an array of shape $(N, C, H, W)$: photo, channel, row, column. The layer has $O$ filters, and each filter writes one output table. One filter is not one kernel but $C$ kernels, one for each input channel. So the kernels have shape $(O, C, k_h, k_w)$: filter, input channel, row, column. Each filter also has one bias number $b_o$.

At one position, a filter multiplies each of its $C$ kernels with the block of its own channel, adds up **all** the products of all channels, and then adds its bias **once**. The kernels are not turned. With zeros added on every side of each photo (`pad` rows and columns) giving $P$, and steps of `stride` $s$ in both directions:

$$Y[n, o, r, c] = b_o + \sum_{m=0}^{C-1} \sum_{i=0}^{k_h - 1} \sum_{j=0}^{k_w - 1} K[o, m, i, j] \cdot P[n, m, r s + i, \; c s + j]$$

The output has shape $(N, O, A, B)$, where

$$A = \left\lfloor \frac{H + 2 \cdot \text{pad} - k_h}{s} \right\rfloor + 1, \quad B = \left\lfloor \frac{W + 2 \cdot \text{pad} - k_w}{s} \right\rfloor + 1$$

**Write `filter_photos(photos, kernels, bias, stride, pad)`.** `photos` and `kernels` are 4-D float arrays, `bias` is a 1-D float array of length $O$, `stride` and `pad` are whole numbers. Return the 4-D output. The kernels always fit. Do not change the inputs.

The largest case needs about 80 million products, so plain Python loops over all of them are too slow. The program around your function reads the cases and prints the results.
