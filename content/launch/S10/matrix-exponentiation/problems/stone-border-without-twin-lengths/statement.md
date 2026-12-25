Raghu is laying a stone border of length exactly `n` metres along his garden. The shop sells slabs of length `1`, `2` and `3` metres, as many as he likes. A slab of length `1` comes in `c1` colours, a slab of length `2` in `c2` colours and a slab of length `3` in `c3` colours.

He lays the slabs one after another. **Two neighbouring slabs must never have the same length**, whatever their colours.

**Count the different borders of length `n`, modulo `1000000007`.** Two borders are different if at some place along the order the slabs differ in length or colour.

Write the function `countBorders(n, c1, c2, c3)` (in Python and C: `count_borders`) that returns the count.
