A mandi grades mangoes with a camera and a small network. Somebody typed the list of layers by hand, and the program stops with a long error. Before running anything, follow the **shape** of the photo through the list.

The photo starts with the shape $(C, H, W)$: channels, rows, columns. A flat list of numbers has the shape $(n)$. There are four kinds of layer:

- `conv c_in c_out k s p`: a $k \times k$ kernel with stride $s$, and $p$ empty rows or columns on **each** side. It needs three axes and exactly `c_in` channels. The new shape is $(c_{out}, H', W')$.
- `pool k s`: a $k \times k$ window with stride $s$ and no padding. It needs three axes and keeps the channels.
- `flatten`: turns $(C, H, W)$ into $(C \cdot H \cdot W)$. It needs three axes.
- `dense n_in n_out`: needs a flat list of exactly `n_in` numbers and gives $(n_{out})$.

For `conv` and `pool` (where $p = 0$) each side follows the same rule, rounded down:

$$H' = \left⌊\frac{H + 2p - k}{s} \right⌋ + 1$$

The window must fit at least once: $H + 2p \ge k$, and the same for $W$. A layer **cannot work** when one of its needs is not met.

**Write `trace_shapes(shape, layers)`.** `shape` is a tuple `(C, H, W)`. `layers` is a list of tuples such as `("conv", 3, 8, 5, 1, 2)`, `("pool", 2, 2)`, `("flatten",)` and `("dense", 200, 10)`. Return two things: the list of shapes (tuples) after each layer that worked, and the number of the first layer that cannot work, counted from 1, or `0` when all work. Stop at that layer.

The program around your function reads the cases and prints the results.
