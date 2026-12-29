Find which pixels an output cell of a stack of 1-D sliding layers can see.

The input strip has `n` pixels from 0. A layer is `(k, s, p, d)`: kernel size, stride, padding on each end, dilation. On `m` cells it gives `floor((m + 2p - d(k-1) - 1) / s) + 1` cells, and its cell $i$ reads

$$i \cdot s - p + d \cdot u, \quad u = 0, 1, \dots, k-1$$

of its input. A place below 0 or above `m - 1` is **padding**: it sees nothing.

**Write `view_of_cells(n, layers, cells)`.** `layers` is `(L, 4)` integers, first layer first, and `cells` holds `q` cell numbers of the last layer. Return:

- `size`: cells after the last layer.
- `field`: how many pixels wide a cell's view is, first to last pixel, if the strip had no ends.
- `jump`: how many pixels the view moves from one cell to the next.
- `centre`: the middle of cell 0's view on the endless strip. Pixel $j$ sits at place $j$, so this can be negative or end in .5.
- `box`: `(q, 2)`: for every asked cell, the smallest and largest **real** pixel that reaches it through the layers, or `-1` for both if none.

Kernel values do not matter: every place a kernel reads counts.
