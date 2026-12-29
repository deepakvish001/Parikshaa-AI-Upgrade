Shrink with max pooling, weigh the kept values, put them back where they came from, and compute the gradients.

`x` is `(C, H, W)`, every channel alone.

1. **Shrink.** A `k` × `k` window starts top left and moves `s`, never leaving the photo. It keeps its largest value and that pixel's row and column (on ties the first in row order). `out` is `(C, Ho, Wo)` with $Ho = ⌊(H - k) / s⌋ + 1$, $Wo = ⌊(W - k) / s⌋ + 1$.
2. **Weigh.** $y = out \odot w$, place by place.
3. **Put back.** Canvas `u` `(C, H2, W2)` is full of 0. Windows are taken in row order, each writing its `y` at the remembered row and column. A later window **writes over** an earlier one, even with 0. If the canvas has no such place, the number is dropped.

Later layers send back `gu` shaped like `u`: $gu = \partial L / \partial u$.

**Write `peaks_round_trip(x, w, gu, k, s)`.** Return `u`, `dx` $= \partial L / \partial x$ and `dw` $= \partial L / \partial w$. Remembered places count as fixed. `H2`, `W2` come from the shape of `gu`. Do not change the inputs.
