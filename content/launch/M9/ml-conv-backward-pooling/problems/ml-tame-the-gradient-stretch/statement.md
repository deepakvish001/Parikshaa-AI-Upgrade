A loom repeats one saree pattern in all directions, so the pattern has no border: after its last row comes its first row again, and the same holds for columns. The pattern `x` has the shape `(C, n, m)`: channels, rows, columns. A network layer has the stencils `w` of shape `(O, C, kh, kw)` and gives `y` of shape `(O, n, m)`:

$$y[o, i, j] = \sum_{c} \sum_{e=0}^{kh-1} \sum_{f=0}^{kw-1} w[o, c, e, f] \cdot x[c,\ (i + e)\ \text{mod}\ n,\ (j + f)\ \text{mod}\ m]$$

Write `x` and `y` as long vectors. Then $y = A x$ with a matrix `A` of `O · n · m` rows and `C · n · m` columns, and a gradient `g` for `y` goes back to `x` as $A^\top g$. Its **stretch** is $\|A^\top g\| / \|g\|$, where $\|\cdot\|$ is the root of the sum of squares. When many layers stretch, gradients explode. So the layer is calmed in three steps.

1. **Measure.** `before` is the largest stretch over all `g` that are not 0.
2. **Clip.** Take the singular value decomposition $A = P S Q^\top$ and replace every singular value in `S` that is above `bound` by `bound`. The new matrix is again a layer with the wrap-round rule above, but its stencils `z` may be as large as the pattern, with the shape `(O, C, n, m)`.
3. **Cut.** Keep only the first `kh` rows and `kw` columns of each stencil: `cut[o, c, e, f] = z[o, c, e, f]` for `e < kh`, `f < kw`. The rest becomes 0.

Cutting can push the stretch above `bound` again, so measure once more: `after` is the largest stretch of the layer with the stencils `cut` on the same pattern size.

**Write `calm_layer(w, n, m, bound)`.** Return `before`, `cut` of the shape of `w`, and `after`. Do not change the inputs. The full matrix `A` would have up to billions of entries, so it cannot be built.

The program around your function reads the cases and prints the results.
