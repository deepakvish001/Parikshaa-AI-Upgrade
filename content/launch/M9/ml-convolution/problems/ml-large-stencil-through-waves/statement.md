Run a convolution whose kernels are as large as the photo, fast enough for the time limit.

`x` is `(C, H, W)`, stencils `w` `(M, C, kh, kw)`. Pad `pad` zeros on all sides, then slide every stencil, stride 1, **without flipping**:

$$\text{out}_{m r s} = \sum_{c} \sum_{i, j} w_{m c i j} \cdot \text{padded}_{c, r + i, s + j}$$

**Write `wide_stencils(x, w, pad)`.** Both inputs are integer arrays. Return the float array `out` `(M, oh, ow)` with `oh = H + 2·pad - kh + 1` and `ow = W + 2·pad - kw + 1`. Do not change the inputs.

In the largest tests one photo with all its stencils needs more than 10 billion products place by place, which does not fit into the time limit. Your way must cost about the same for a 5 by 5 stencil and a 120 by 120 one.
