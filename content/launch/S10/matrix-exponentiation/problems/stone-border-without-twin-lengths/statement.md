Count the borders of length `n` in which two neighbouring slabs never have the same length.

Slabs have length `1`, `2` or `3` metres, with any number of each. A slab of length `1` comes in `c1` colours, length `2` in `c2` colours and length `3` in `c3` colours.

Slabs are laid one after another. **Two neighbouring slabs must never have the same length**, whatever their colours.

**Return the number of different borders modulo `1000000007`.** Two borders are different if at some place along the order the slabs differ in length or colour.

Write the function `countBorders(n, c1, c2, c3)` (in Python and C: `count_borders`).
