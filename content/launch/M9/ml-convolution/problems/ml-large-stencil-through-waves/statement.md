A small observatory in the hills photographs the night sky. A star's glow spreads over a hundred pixels and more, so its stencils are huge: sometimes larger than the photo itself.

The photo `x` has shape `(C, H, W)`: channel, row, column. The stencils `w` have shape `(M, C, kh, kw)`. The photo gets a border of `pad` zeros on all four sides. Then every stencil slides over it, stride 1, **without flipping**:

$$\text{out}_{m r s} = \sum_{c} \sum_{i, j} w_{m c i j} \cdot \text{padded}_{c, r + i, s + j}$$

**Write `wide_stencils(x, w, pad)`.** Both inputs are integer arrays. Return the float array `out` of shape `(M, oh, ow)` with `oh = H + 2·pad - kh + 1` and `ow = W + 2·pad - kw + 1`. Do not change the inputs.

In the largest tests one photo with all its stencils needs more than 10 billion products when they are added up place by place. That does not fit into the time limit, however well the loop is written. Your way must cost about the same for a stencil of 5 by 5 and one of 120 by 120.
