A brick kiln yard is a grid with `r` rows and `c` columns. Square `(i, j)` holds `yard[i][j]` loose bricks. Raju drives a cart from the top left square to the bottom right square, and picks up all bricks on every square he passes, including both ends.

The cart moves one square **right** or one square **down** at a time. Its handle is stiff. A **turn** happens when one move is right and the next is down, or one is down and the next is right. The first move is not a turn. Raju can manage **at most `k` turns**.

**Find the largest number of bricks he can collect. If he cannot reach the last square at all, the answer is `-1`.**

Write the function `mostBricks(yard, k)` (in Python and C: `most_bricks`) that returns it.
