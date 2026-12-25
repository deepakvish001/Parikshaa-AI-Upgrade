An undercover officer follows a courier who starts at the safe house, the point `(0, 0)`. The courier makes `g` trips, one after another. For trip `i` the officer has decoded a letter that lists some possible moves `(dx, dy)`. The courier **takes exactly one move from each letter**, and his position changes by that move.

The officer must know how large the search area has to be.

**Over all possible choices, find the largest squared distance from the safe house at which the courier can end, that is, the largest value of `x² + y²`.**

Write the function `farthestSquare(letters)` (in Python and C: `farthest_square`).
