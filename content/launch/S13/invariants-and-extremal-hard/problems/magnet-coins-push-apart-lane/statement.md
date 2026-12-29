**Find how many pushes it takes until no square has 2 or more coins.** Squares in an endless row are numbered `..., -2, -1, 0, 1, 2, ...`. You start with `a_i` coins on square `x_i`, for `n` different squares.

One **push** picks any square with at least 2 coins, takes 2 coins from it, and puts one on the square just to the left and one on the square just to the right.

Pushes repeat until no square has 2 or more coins. This always ends, and the number of pushes is the same whatever squares are picked.

Write `totalPushes(x, a)` (in Python and C: `total_pushes`) that returns this number.
