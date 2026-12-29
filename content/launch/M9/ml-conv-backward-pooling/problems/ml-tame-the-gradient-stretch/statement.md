Measure how much a wrap-around convolution stretches gradients, clip it, cut it back to the kernel size and measure again.

The pattern `x` `(C, n, m)` wraps round in rows and columns. With stencils `w` `(O, C, kh, kw)` the layer gives `y` `(O, n, m)`:

$$y[o, i, j] = \sum_{c} \sum_{e=0}^{kh-1} \sum_{f=0}^{kw-1} w[o, c, e, f] \cdot x[c,\ (i + e)\ \text{mod}\ n,\ (j + f)\ \text{mod}\ m]$$

As long vectors, $y = A x$ with `A` of `O · n · m` rows and `C · n · m` columns; a gradient `g` goes back as $A^\top g$. Its **stretch** is $\|A^\top g\| / \|g\|$ ($\|\cdot\|$ is the root of the sum of squares).

1. **Measure.** `before` is the largest stretch over all non-zero `g`.
2. **Clip.** With $A = P S Q^\top$ (SVD), replace every singular value above `bound` by `bound`. The result is again a wrap-round layer, but its stencils `z` may be `(O, C, n, m)`.
3. **Cut.** `cut[o, c, e, f] = z[o, c, e, f]` for `e < kh`, `f < kw`; the rest is 0.

Cutting can push stretch above `bound` again: `after` is the largest stretch with stencils `cut` on the same size.

**Write `calm_layer(w, n, m, bound)`.** Return `before`, `cut` (shaped like `w`) and `after`. Do not change the inputs. `A` can have billions of entries, so it cannot be built.
