Lay image patches out as columns, compute a convolution with them, and count how often each pixel is covered.

`x` is `(N, C, H, W)`, weights `w` `(M, C, kh, kw)`, one bias per kernel in `b`. Kernels are not flipped. Pad `pad` zeros on all sides; the window moves `stride` pixels. So there are `oh = floor((H + 2·pad - kh) / stride) + 1` places down and `ow = floor((W + 2·pad - kw) / stride) + 1` across.

**Write `layer_by_columns(x, w, b, stride, pad)`.** All inputs are integer arrays. Return:

- `cols` `(C·kh·kw, N·oh·ow)`. Each **column** is one patch: all of channel 0 first, then channel 1, and so on; inside a channel row by row. **Columns** are ordered by photo, then by window place: top row left to right, then the next row.
- `out` `(N, M, oh, ow)`:

$$\text{out} = b_m + \sum_{c, i, j} w_{m c i j} \cdot \text{patch}_{c i j}$$

- `counts` `(H, W)`: for each real pixel of **one** photo, how many window places cover it. The border is not included. An unreached pixel has 0.

Do not change the inputs.
