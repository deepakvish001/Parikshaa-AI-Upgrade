Learn the value of queen positions on a carrom board with tile coding: `K` shifted grids laid over the board.

**Write `board_values(W, H, w, h, K, log, asked, alpha, gamma)`.** The board is `W` by `H`; all tiles are `w` by `h`. `log` is an integer array `(n, 5)`, `asked` `(m, 2)`. All tile weights start at 0.

**Tiles** (every division rounds down). For $k = 0, 1, \dots, K - 1$, grid $k$ has shifts

$$X_k = \lfloor k \, w / K \rfloor, \quad Y_k = \lfloor ((3k) \bmod K) \, h / K \rfloor$$

and $(x, y)$ lies in column $\lfloor (x + X_k) / w \rfloor$, row $\lfloor (y + Y_k) / h \rfloor$. So each place has exactly `K` tiles; its value $v(x, y)$ is the **sum** of their weights.

**Learning.** A row `(x, y, r, x2, y2)`: queen at $(x, y)$, stroke gave $r$, now at $(x2, y2)$. If both are `-1`, it is pocketed. In order:

1. $d = r + \gamma \, v(x2, y2) - v(x, y)$ with present weights; after a pocket $v(x2, y2)$ is 0.
2. Each of the `K` tiles of $(x, y)$ gets $\frac{\alpha}{K} \, d$ added. No other weight changes.

**Return two things, `m` each:** the value of each asked place after the whole log, and how many of its `K` tiles were ever a tile of some $(x, y)$ in the log (counted even if the weight is 0).
