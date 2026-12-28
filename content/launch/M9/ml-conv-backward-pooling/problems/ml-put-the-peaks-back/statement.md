A network repairs photos of an old haveli's wall painting. It first makes the photo small, remembers **where** each kept value stood, and later puts the values back on an empty canvas. The photo `x` has the shape `(C, H, W)`: channels, rows, columns. Every channel is handled alone, in three steps.

1. **Shrink.** A window of `k` by `k` pixels starts at the top left corner and moves `s` pixels at a time, never leaving the photo. It keeps its largest value and remembers that pixel's row and column. If several are equally large, it takes the first in row order (smallest row, then smallest column). This gives `out` of shape `(C, Ho, Wo)` with $Ho = \lfloor (H - k) / s \rfloor + 1$ and $Wo = \lfloor (W - k) / s \rfloor + 1$.
2. **Weigh.** Every kept value is multiplied by its own weight: $y = out \odot w$, place by place.
3. **Put back.** The canvas `u` has the shape `(C, H2, W2)` and is full of 0. The windows are taken in row order, and each writes its number of `y` on the canvas at the row and column it remembered. A later window **writes over** an earlier one, even with a 0. If the canvas has no such row or column, the number is dropped.

Later layers send back `gu` of the shape of `u`: $gu = \partial L / \partial u$, how fast the loss $L$ changes with each canvas pixel.

**Write `peaks_round_trip(x, w, gu, k, s)`.** Return `u`, `dx` $= \partial L / \partial x$ and `dw` $= \partial L / \partial w$. The remembered places count as fixed. `H2` and `W2` are found in the shape of `gu`. Do not change the inputs.

The program around your function reads the cases and prints the results.
