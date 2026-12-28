A farmer has a map of how damp the field is, one number for each square of land. A network smooths the map: a window moves over it and gives the **average** of what it sees.

The map `x` has the shape `(C, H, W)`: channels, rows, columns. The window has `kh` rows and `kw` columns and moves `sh` rows down and `sw` columns right. Before that, `ph` empty rows are put above and below the map, and `pw` empty columns on its left and right. The result has the shape `(C, Ho, Wo)` with

$$Ho = \lfloor (H + 2ph - kh) / sh \rfloor + 1, \qquad Wo = \lfloor (W + 2pw - kw) / sw \rfloor + 1$$

There is no land in the empty border, so it must not pull the average down: divide the sum by the number of **real** squares in the window, not by `kh · kw`. Every window holds at least one real square.

Later layers send back `g`, of the same shape as the result: $g = \partial L / \partial out$, how fast the loss $L$ changes with each average.

**Write `share_blame(x, g, k, s, p)`.** `k`, `s` and `p` are the pairs `(kh, kw)`, `(sh, sw)` and `(ph, pw)`. Return `out`, the averages, and `dx` $= \partial L / \partial x$, which has the shape of `x`, without the border. A square that is in no window gets 0. Do not change the inputs.

The program around your function reads the cases and prints the results.
