Average a photo of any size into an `a` by `b` grid (`a · b` boxes), and send the gradient back.

`x` is `(C, H, W)`. Box row `i` (from 0) covers photo rows from $⌊iH/a⌋$ up to, not including, $⌈(i+1)H/a⌉$; box column `j` covers $⌊jW/b⌋$ up to, not including, $⌈(j+1)W/b⌉$. $⌊\cdot⌋$ rounds down, $⌈\cdot⌉$ up. When sizes do not divide evenly, neighbouring boxes **share** a row or column. The grid may be larger than the photo. With `a = b = 1` the only box is the whole photo.

Later layers send back `g` `(C, a, b)`: $g = \partial L / \partial out$.

**Write `pool_to_grid(x, g, a, b)`.** Return `out` `(C, a, b)`, the averages, and `dx` $= \partial L / \partial x$, `(C, H, W)`. Do not change the inputs.
