A marsh is a huge grid of spots with integer coordinates. `n` bitterns are calling. Bird `i` stands at `(x, y)` and has loudness `d`: it is heard at spot `(p, q)` when `|p - x| + |q - y| ≤ d`.

A warden wants to make a recording. A spot is **good** if at least `n - 1` of the birds are heard there, so at most one bird is missing.

**Count the good spots.** The grid has no border, and a bird's own spot counts like any other.

Write the function `countSpots(n, x, y, d)` (in Python and C: `count_spots`). The answer can be larger than 2^53.
