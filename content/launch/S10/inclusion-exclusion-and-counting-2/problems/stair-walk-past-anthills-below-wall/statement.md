A plot of land has marked corner points `(x, y)`. A surveyor walks from the gate `(0, 0)` to the well `(n, m)`. Each step goes either **east** (`x` grows by 1) or **north** (`y` grows by 1).

A wall runs along the diagonal of the plot. The surveyor may touch it but never cross it: **at every point of the walk, `y ≤ x`.** There are also `k` anthills at given points, and the walk **must not pass through any of them**.

**Count the different walks,** modulo `1000000007`.

Write the function `countWalks(n, m, hills)` (in Python and C: `count_walks`) that returns this count.
