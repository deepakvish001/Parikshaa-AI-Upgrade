A toll camera reads number plates from a long strip of `n` pixels, numbered from 0. The strip goes through a stack of sliding layers. When a plate is misread, the engineers ask: which pixels could this one output cell see at all?

Rows and columns behave alike, so we work along one side. A layer is `(k, s, p, d)`: kernel size, stride, padding on each end, dilation. On an input of `m` cells it gives `floor((m + 2p - d(k-1) - 1) / s) + 1` cells, and its cell $i$ reads the places

$$i \cdot s - p + d \cdot u, \quad u = 0, 1, \dots, k-1$$

of its input. A place below 0 or above `m - 1` is **padding**: an empty zero that sees nothing.

**Write `view_of_cells(n, layers, cells)`.** `layers` is an integer array of shape `(L, 4)`, first layer first, and `cells` holds `q` cell numbers of the last layer. Return five things:

- `size`: the number of cells after the last layer.
- `field`: how many pixels wide the view of a cell is, from its first to its last pixel, if the strip had no ends.
- `jump`: how many pixels the view moves from one cell to the next.
- `centre`: the middle of the view of cell 0 on the strip without ends. Pixel $j$ sits at the place $j$, so this can be negative or end in .5.
- `box`: an array of shape `(q, 2)`. For every asked cell, the smallest and the largest **real** pixel that reaches it through the layers. If no pixel reaches it, both are `-1`.

The values of the kernels do not matter: every place a kernel reads counts.
