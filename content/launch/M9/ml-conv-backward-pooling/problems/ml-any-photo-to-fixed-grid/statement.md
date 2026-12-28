A school collects photos of its students from many phones, so every photo has another size. The last layer of the network needs a grid of exactly `a` rows and `b` columns. So we cut each photo into `a · b` boxes, whatever its size, and take the **average** of each box.

The photo `x` has the shape `(C, H, W)`: channels, rows, columns. Box row `i` (from 0) covers the photo rows from $\lfloor iH/a \rfloor$ up to, but not including, $\lceil (i+1)H/a \rceil$. Box column `j` covers the photo columns from $\lfloor jW/b \rfloor$ up to, but not including, $\lceil (j+1)W/b \rceil$. Here $\lfloor \cdot \rfloor$ rounds down and $\lceil \cdot \rceil$ rounds up. When the sizes do not divide evenly, boxes next to each other **share** a row or a column. The grid may also be larger than the photo. With `a = b = 1` the only box is the whole photo.

Later layers send back `g` of shape `(C, a, b)`: $g = \partial L / \partial out$, how fast the loss $L$ changes with each average.

**Write `pool_to_grid(x, g, a, b)`.** Return `out` of shape `(C, a, b)`, the averages, and `dx` $= \partial L / \partial x$ of shape `(C, H, W)`. Do not change the inputs.

The program around your function reads the cases and prints the results.
