On Diwali night a drone photographs a ground full of diyas. A small network looks at the photo through a square window of `k` by `k` pixels and keeps only the **largest** value of each window. The window starts at the top left corner and moves `s` pixels at a time, down and to the right. It never leaves the photo, so the last rows or columns may not be covered.

The photo `x` has the shape `(C, H, W)`: channels, rows, columns. Every channel is handled alone. The result `out` has the shape `(C, Ho, Wo)` with

$$Ho = \lfloor (H - k) / s \rfloor + 1, \qquad Wo = \lfloor (W - k) / s \rfloor + 1$$

Later layers send back `g`, of the same shape as `out`: $g = \partial L / \partial out$, how fast the loss $L$ changes with each kept value. A window passes its whole number of `g` to the **one** pixel it kept. If several pixels of a window share the largest value, it kept the **first in row order**: the smallest row, then the smallest column. A pixel kept by several windows gets the **sum** of their numbers. All other pixels get 0.

**Write `blame_brightest(x, g, k, s)`.** `x` and `g` are float arrays. Return `out` and `dx`, where `dx` has the shape of `x` and holds what each pixel gets. Do not change the inputs.

The program around your function reads the cases and prints the results.
