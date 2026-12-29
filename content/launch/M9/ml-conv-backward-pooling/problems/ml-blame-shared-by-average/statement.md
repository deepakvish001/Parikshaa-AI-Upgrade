Do average pooling with zero padding that is **not counted** in the average, and its backward pass.

`x` is `(C, H, W)`. The window is `kh` × `kw`, moving `sh` down and `sw` right, after padding `ph` rows above and below and `pw` columns left and right. The result is `(C, Ho, Wo)` with

$$Ho = ⌊(H + 2ph - kh) / sh⌋ + 1, \qquad Wo = ⌊(W + 2pw - kw) / sw⌋ + 1$$

Divide each sum by the number of **real** cells in the window, not by `kh · kw`. Every window holds at least one real cell.

Later layers send back `g`, shaped like the result: $g = \partial L / \partial out$.

**Write `share_blame(x, g, k, s, p)`.** `k`, `s`, `p` are the pairs `(kh, kw)`, `(sh, sw)`, `(ph, pw)`. Return `out`, the averages, and `dx` $= \partial L / \partial x$, shaped like `x`, without the border. A cell in no window gets 0. Do not change the inputs.
