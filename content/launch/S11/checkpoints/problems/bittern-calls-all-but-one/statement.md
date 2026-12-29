Count the grid spots where at most one of `n` birds cannot be heard.

- The grid has integer coordinates and no border.
- Bird `i` (a bittern) stands at `(x, y)` and has loudness `d`. It is heard at spot `(p, q)` when `|p - x| + |q - y| ≤ d`.
- A spot is **good** if at least `n - 1` of the birds are heard there.

A bird's own spot counts like any other.

Write the function `countSpots(n, x, y, d)` (in Python and C: `count_spots`). **Return the number of good spots.** The answer can be larger than 2^53.
