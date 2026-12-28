A block printing workshop has a layer `A` that makes a small sketch out of a large photo of cloth. The photo `v` has the shape `(B, HB, WB)`: channels, rows, columns. The stencils `w` have the shape `(C, B, kh, kw)`. The photo gets `ph` rows of zeros above and below and `pw` columns of zeros on the left and right. Then each stencil slides over it, `sh` rows down and `sw` columns right at a time, without being turned. With the zeros around the photo written as $v = 0$:

$$(A v)[c, i, j] = \sum_{b} \sum_{e=0}^{kh-1} \sum_{f=0}^{kw-1} w[c, b, e, f] \cdot v[b,\ i \cdot sh - ph + e,\ j \cdot sw - pw + f]$$

The sketch has $\lfloor (HB + 2ph - kh)/sh \rfloor + 1$ rows and $\lfloor (WB + 2pw - kw)/sw \rfloor + 1$ columns.

Now the workshop needs a layer that goes the other way, from a sketch `x` of shape `(C, H, W)` to a photo `y` of shape `(B, HB, WB)`, with the **same** stencils. `y` is fixed by one rule: for **every** photo `v` of that shape,

$$\sum_{c,i,j} x[c,i,j] \cdot (A v)[c,i,j] = \sum_{b,r,q} y[b,r,q] \cdot v[b,r,q]$$

There is exactly one such `y`.

**Write `way_back(x, w, s, p, size)`.** `s`, `p` and `size` are the pairs `(sh, sw)`, `(ph, pw)` and `(HB, WB)`. Return `y`. If the layer `A` does not turn a photo of `HB` by `WB` into a sketch of exactly `H` by `W`, return `None`. A stencil that does not fit into the photo with its zeros gives no sketch, so that is `None` too. Do not change the inputs.

The program around your function reads the cases and prints the results.
