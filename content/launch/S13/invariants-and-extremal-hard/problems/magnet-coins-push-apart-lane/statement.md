A magician has a paper strip with squares in one endless row. The squares are numbered with all the integers: `..., -2, -1, 0, 1, 2, ...`. He puts coins on `n` different squares: `a_i` coins in a pile on square `x_i`.

The coins are magnets, and two coins on one square push each other apart. So the magician repeats this **push** as long as he can: he picks any square with at least 2 coins, takes 2 coins from it, and puts one of them on the square just to the left and the other on the square just to the right.

He stops when no square has 2 or more coins. One can prove that he always stops, and that the number of pushes is the same whatever squares he picks.

**Find the number of pushes.**

Write the function `totalPushes(x, a)` (in Python and C: `total_pushes`) that returns this number.
