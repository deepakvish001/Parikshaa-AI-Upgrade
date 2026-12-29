Follow the shape of a photo through a list of layers and find the first one that cannot work.

The photo starts as $(C, H, W)$: channels, rows, columns. A flat list is $(n)$. Layers:

- `conv c_in c_out k s p`: $k \times k$ kernel, stride $s$, $p$ empty rows or columns on **each** side. Needs three axes and exactly `c_in` channels. New shape $(c_{out}, H', W')$.
- `pool k s`: $k \times k$ window, stride $s$, no padding. Needs three axes, keeps channels.
- `flatten`: $(C, H, W)$ to $(C \cdot H \cdot W)$. Needs three axes.
- `dense n_in n_out`: needs a flat list of exactly `n_in` numbers, gives $(n_{out})$.

For `conv` and `pool` (where $p = 0$), rounded down:

$$H' = \left⌊\frac{H + 2p - k}{s} \right⌋ + 1$$

The window must fit at least once: $H + 2p \ge k$, and the same for $W$. A layer **cannot work** when a need is not met.

**Write `trace_shapes(shape, layers)`.** `shape` is `(C, H, W)`. `layers` is a list of tuples such as `("conv", 3, 8, 5, 1, 2)`, `("pool", 2, 2)`, `("flatten",)`, `("dense", 200, 10)`. Return the list of shapes after each layer that worked, and the number of the first layer that cannot work, counted from 1, or `0` when all work. Stop at that layer.
