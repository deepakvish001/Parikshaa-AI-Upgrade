Do max pooling and send each window's gradient back to the one pixel it kept.

`x` is `(C, H, W)`, every channel alone. A `k` × `k` window starts top left and moves `s` pixels, never leaving the photo. `out` is `(C, Ho, Wo)` with

$$Ho = ⌊(H - k) / s⌋ + 1, \qquad Wo = ⌊(W - k) / s⌋ + 1$$

Later layers send back `g` shaped like `out`: $g = \partial L / \partial out$. A window passes its `g` to the **one** pixel it kept. On equal maxima it kept the **first in row order** (smallest row, then column). A pixel kept by several windows gets the **sum**. Other pixels get 0.

**Write `blame_brightest(x, g, k, s)`.** `x`, `g` are float arrays. Return `out` and `dx`, shaped like `x`. Do not change the inputs.
