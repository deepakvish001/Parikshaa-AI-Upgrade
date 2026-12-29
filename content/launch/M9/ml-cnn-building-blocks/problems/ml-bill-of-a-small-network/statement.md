For every layer of a small network, count the stored numbers and the work for one photo.

A photo has shape $(C, H, W)$. Every layer in the list fits its input:

- `conv out k s p b`: `out` kernels of size $k \times k$ over **all** input channels, stride $s$, $p$ zero rows and columns on each side.
- `pool k s`: a $k \times k$ window, stride $s$, no padding. Keeps channels, learns nothing.
- `dense out b`: every output reads **all** numbers of the layer before. The output is a flat list of `out` numbers.

The new side after `conv` and `pool` is $⌊(\text{side} + 2p - k) / s⌋ + 1$ ($p = 0$ for pool). When $b = 1$, every output channel (or dense output) also learns one bias.

Per layer:

- **params**: all learned numbers, weights and biases;
- **work**: multiply-adds for one photo. Each weight used once at one output place counts 1. Biases and pooling count 0. Border places count like any other.

**Write `network_bill(shape, layers)`.** `shape` is `(C, H, W)`, `layers` a list of tuples such as `("conv", 16, 3, 1, 1, 1)`, `("pool", 2, 2)`, `("dense", 10, 0)`. Return two lists of whole numbers, `params` and `work`, one entry per layer.
