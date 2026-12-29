Collect the most bricks on a right-and-down grid path that turns at most `k` times.

The grid has `r` rows and `c` columns, and square `(i, j)` holds `yard[i][j]` bricks. A cart goes from the top left square to the bottom right square and picks up all bricks on every square it passes, including both ends.

- It moves one square **right** or one square **down** at a time.
- A **turn** happens when one move is right and the next is down, or one is down and the next is right. The first move is not a turn.
- There can be **at most `k` turns**.

**Return the largest number of bricks it can collect. If it cannot reach the last square at all, the answer is `-1`.**

Write the function `mostBricks(yard, k)` (in Python and C: `most_bricks`) that returns it.
