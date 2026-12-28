A village school wants an app that names birds from photos. The phones are cheap, so two numbers decide which network fits: how much must be **stored**, and how much must be **computed** for one photo.

A photo has the shape $(C, H, W)$: channels, rows, columns. The network is a list of layers, and every layer in it fits its input:

- `conv out k s p b`: `out` kernels of size $k \times k$ over **all** input channels, stride $s$, $p$ empty rows and columns on each side.
- `pool k s`: a $k \times k$ window with stride $s$, no padding. It keeps the channels and learns nothing.
- `dense out b`: every output reads **all** numbers of the layer before, whatever their shape. The output is a flat list of `out` numbers.

The new side after `conv` and `pool` is $⌊(\text{side} + 2p - k) / s⌋ + 1$, with $p = 0$ for the pool. When $b = 1$, every output channel (or every dense output) also learns one bias.

For each layer work out:

- **params**: all learned numbers, weights and biases;
- **work**: the multiply-adds for one photo. Each weight used once at one output place counts 1. Biases and pooling count 0. Empty border places count like any other place.

**Write `network_bill(shape, layers)`.** `shape` is `(C, H, W)` and `layers` a list of tuples such as `("conv", 16, 3, 1, 1, 1)`, `("pool", 2, 2)`, `("dense", 10, 0)`. Return two lists of whole numbers, `params` and `work`, with one entry a layer.

The program around your function also prints both totals and the layer that is heaviest in each list.
