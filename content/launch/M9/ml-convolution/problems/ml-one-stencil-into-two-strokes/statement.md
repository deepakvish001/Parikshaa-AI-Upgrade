A phone app softens the background of a selfie with a wide kernel. On an old phone this is slow. The team notices that some kernels are only a tall stroke times a flat stroke:

$$P_{ij} = c_i \cdot r_j$$

Here $c$ is a column of `kh` numbers and $r$ a row of `kw` numbers. Let us call such a $P$ a **pure** kernel. Any kernel $K$ can be replaced by the pure kernel closest to it. The error of the copy is

$$E = \sqrt{\sum_{i,j} (K_{ij} - P_{ij})^2}$$

**Write `two_strokes(kernel, image)`.** `kernel` is an integer array of shape `(kh, kw)`, `image` an integer array of shape `(H, W)`. Return three things:

- `pure`: `True` if $K$ is pure itself, that is, the smallest possible $E$ is 0. Count anything below `0.000001` as 0.
- `error`: the smallest possible $E$.
- `out`: the float array of shape `(H - kh + 1, W - kw + 1)` you get by sliding the **closest pure kernel** $P$ (not $K$) over the image: no padding, stride 1, no flipping. Each value is the sum of the products of $P$ with the pixels under it.

In every case exactly one $P$ is the closest. A kernel of zeros is pure, with $P = 0$. Do not change the inputs.
