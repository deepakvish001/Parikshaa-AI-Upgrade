A net looks at the letters in the `n` trays of a sorting table. Tray $j$ gives an input vector $x_j$ of length `b`, and a linear layer makes an output vector $y_i$ of length `a` for each tray:

$$y_i = \sum_{j=0}^{n-1} W_{ij} \, x_j$$

$W_{ij}$ is a matrix with `a` rows and `b` columns. All positions count from 0.

You also get `g` **moves**. A move $m$ carries what is in tray $i$ to tray $m_i$; each tray gets exactly one new content. A layer **keeps** a move when, for every input, moving the inputs first and then using the layer gives the same as using the layer first and then moving its outputs.

The trained layer $W$ does not keep the moves. Among **all** layers $A$ of the same shape that keep every one of the `g` moves, find the one nearest to it, with the smallest

$$D = \sum_{i,j} \|A_{ij} - W_{ij}\|^2$$

where $\|\cdot\|^2$ is the sum of the squared entries.

**Write `keep_moves(W, moves)`.** `W` is a float array of shape `(n, n, a, b)` and `moves` an int64 array of shape `(g, n)`. Return `A`, of the shape of `W`, and `free`: how many numbers one can choose freely in a layer that keeps all the moves (the dimension of the space of such layers). `g` may be 0. Do not change the inputs.

The program around your function prints `free`, $D$, and the outputs of your layer for one given input.
