A handloom shed photographs every sari to find broken threads. The photos `x` have shape `(N, C, H, W)`: photo, channel, row, column. A layer slides `M` kernels over them. Its weights `w` have shape `(M, C, kh, kw)` and there is one bias per kernel in `b`. The kernels are not flipped. Every photo first gets a border of `pad` zeros on all four sides; the window moves `stride` pixels at a time, down and across. So there are `oh = floor((H + 2·pad - kh) / stride) + 1` places down and `ow = floor((W + 2·pad - kw) / stride) + 1` across.

The shed's computer is very fast at one thing only: one big matrix product. So we lay the patches out as the columns of a table.

**Write `layer_by_columns(x, w, b, stride, pad)`.** All inputs are integer arrays. Return three arrays:

- `cols` of shape `(C·kh·kw, N·oh·ow)`. Each **column** is one patch. Inside a column all numbers of channel 0 come first, then channel 1, and so on; inside a channel the patch is read row by row. The **columns** are ordered by photo first, then by the place of the window: the top row of places from left to right, then the next row.
- `out` of shape `(N, M, oh, ow)`: the output of the layer. For photo $n$, kernel $m$ and one place, it is

$$\text{out} = b_m + \sum_{c, i, j} w_{m c i j} \cdot \text{patch}_{c i j}$$

- `counts` of shape `(H, W)`: for each real pixel of **one** photo, the number of window places that cover it. The border is not part of `counts`. A pixel that no window reaches has 0.

Do not change the inputs.
