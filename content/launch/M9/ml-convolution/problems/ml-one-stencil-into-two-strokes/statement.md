Replace a kernel by the closest **separable** (rank one) kernel and convolve with it.

A **pure** kernel is $P_{ij} = c_i \cdot r_j$, with $c$ of `kh` numbers and $r$ of `kw`. The error of replacing kernel $K$ by $P$ is

$$E = \sqrt{\sum_{i,j} (K_{ij} - P_{ij})^2}$$

**Write `two_strokes(kernel, image)`.** `kernel` `(kh, kw)` and `image` `(H, W)` are integer arrays. Return:

- `pure`: `True` if $K$ itself is pure (smallest possible $E$ is 0; count below `0.000001` as 0);
- `error`: the smallest possible $E$;
- `out`: float array `(H - kh + 1, W - kw + 1)` from sliding the **closest pure kernel** $P$ (not $K$) over the image: no padding, stride 1, no flipping; each value is the sum of products.

In every case exactly one $P$ is closest. A kernel of zeros is pure, with $P = 0$. Do not change the inputs.
