On a film set, the floor is a grid. The crew has marked `n` lamp positions, and lamp `i` stands at `(x_i, y_i)`. The director wants the left side of the set to be a mirror image of the right side.

**Decide whether there is a vertical line `x = c` such that reflecting every marked position in that line gives exactly the same set of positions.** `c` may be any number, not only a whole number.

The same position may be marked more than once. Only the positions matter, not how many times each is marked.

Write the function `isMirrored(n, points)` (in Python and C: `is_mirrored`) that returns true or false.
