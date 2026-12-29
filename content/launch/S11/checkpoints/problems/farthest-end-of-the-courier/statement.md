A courier starts at `(0, 0)` and takes exactly one move from each of `g` lists. Find the largest squared distance from the start at which he can end.

- List `i` (a decoded letter) gives some possible moves `(dx, dy)`.
- The `g` trips happen one after another. In each, his position changes by the chosen move.

Over all possible choices, take the largest value of `x² + y²` of the end point.

Write the function `farthestSquare(letters)` (in Python and C: `farthest_square`). **Return that largest value.**
