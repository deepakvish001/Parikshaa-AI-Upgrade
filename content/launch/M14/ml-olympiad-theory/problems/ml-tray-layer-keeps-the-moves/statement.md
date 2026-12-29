Find the linear layer nearest to a trained one that keeps the given moves.

**Write `keep_moves(W, moves)`.** `W` `(n, n, a, b)` floats, `moves` int64 `(g, n)`. Tray $j$ (from 0) gives input $x_j$ of length `b`; output $y_i$ of length `a` is

$$y_i = \sum_{j=0}^{n-1} W_{ij} \, x_j$$

$W_{ij}$ is `a` by `b`. A **move** $m$ carries the content of tray $i$ to tray $m_i$; each tray gets exactly one new content. A layer **keeps** a move when, for every input, moving inputs then applying the layer equals applying the layer then moving outputs.

Among **all** layers $A$ of `W`'s shape that keep all `g` moves, find the one with smallest

$$D = \sum_{i,j} \|A_{ij} - W_{ij}\|^2$$

($\|\cdot\|^2$ = sum of squared entries.)

**Return `A`, and `free`**: the number of values one can choose freely in a layer keeping all moves (the dimension of that space). `g` may be 0. Do not change the inputs.
