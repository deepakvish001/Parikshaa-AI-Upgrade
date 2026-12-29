Write the transposed convolution that goes from a sketch back to a photo, using the same stencils as a convolution `A`.

`A` takes a photo `v` `(B, HB, WB)` with stencils `w` `(C, B, kh, kw)`, padding `ph` rows and `pw` columns of zeros ($v = 0$ outside), stride `sh`, `sw`, not flipped:

$$(A v)[c, i, j] = \sum_{b} \sum_{e=0}^{kh-1} \sum_{f=0}^{kw-1} w[c, b, e, f] \cdot v[b,\ i \cdot sh - ph + e,\ j \cdot sw - pw + f]$$

The sketch has $⌊(HB + 2ph - kh)/sh⌋ + 1$ rows and $⌊(WB + 2pw - kw)/sw⌋ + 1$ columns.

Given a sketch `x` `(C, H, W)`, find `y` `(B, HB, WB)` such that for **every** photo `v`:

$$\sum_{c,i,j} x[c,i,j] \cdot (A v)[c,i,j] = \sum_{b,r,q} y[b,r,q] \cdot v[b,r,q]$$

There is exactly one such `y`.

**Write `way_back(x, w, s, p, size)`.** `s`, `p`, `size` are the pairs `(sh, sw)`, `(ph, pw)`, `(HB, WB)`. Return `y`. If `A` does not turn an `HB` by `WB` photo into a sketch of exactly `H` by `W` (including when a stencil does not fit into the padded photo), return `None`. Do not change the inputs.
