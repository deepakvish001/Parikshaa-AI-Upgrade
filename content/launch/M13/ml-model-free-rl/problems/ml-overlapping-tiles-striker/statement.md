Farhan wants to know how good it is to have the queen at a place $(x, y)$ of a carrom board. The board is `W` by `H` millimetres, so there are far too many places for a table, and nearby places are nearly equally good. He lays `K` grids over the board, all with tiles of `w` by `h`, each grid **shifted** a little. Each tile of each grid has its own weight, at first 0.

**The tiles of a place.** All numbers are whole, and every division rounds down. For $k = 0, 1, \dots, K - 1$ grid $k$ has the shifts

$$X_k = \lfloor k \, w / K \rfloor, \quad Y_k = \lfloor ((3k) \bmod K) \, h / K \rfloor$$

and the place $(x, y)$ lies there in column $\lfloor (x + X_k) / w \rfloor$ and row $\lfloor (y + Y_k) / h \rfloor$. So each place has exactly `K` tiles, one in each grid. Its value $v(x, y)$ is the **sum** of their `K` weights.

**Learning.** A log row is `(x, y, r, x2, y2)`: the queen was at $(x, y)$, a stroke gave $r$ points, and now it is at $(x2, y2)$. If both of these are `-1`, the queen is in the pocket and nothing comes later. For each row, in order:

1. The surprise is $d = r + \gamma \, v(x2, y2) - v(x, y)$, with the weights as they are now. After a pocket, $v(x2, y2)$ counts as 0.
2. Each of the `K` tiles of $(x, y)$ gets $\frac{\alpha}{K} \, d$ added to its weight. All other weights stay, also those of the tiles which only $(x2, y2)$ has.

**The questions.** For each asked place Farhan wants its value after the whole log, and how many of its `K` tiles were ever a tile of some $(x, y)$ in the log. This number tells how much the value can be trusted. It counts a tile that has learnt even if its weight is 0.

**Write `board_values(W, H, w, h, K, log, asked, alpha, gamma)`.** `log` is an integer array of shape `(n, 5)`, `asked` one of shape `(m, 2)`. Return the `m` values and the `m` counts.
