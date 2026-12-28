One token walks for ever on a board with $n$ squares, numbered from 0. Where it goes next depends only on the square it is on now. From many old games we have a table: `counts[i][j]` is how often the token went from square $i$ to square $j$ in one move. The chance of this move is its part of **row** $i$:

$$P_{ij} = \frac{\text{counts}_{ij}}{\sum_{k} \text{counts}_{ik}}$$

A move may lead back to the same square. From every square the token can reach every other one in some number of moves.

The players ask three questions:

- **Shares.** In a very long game, what part of the time does the token stand on each square? These shares $s_j$ add to 1, and they no longer change when everybody makes one more move: the share of a square is all that arrives there, $s_j = \sum_i s_i P_{ij}$.
- **Steps.** One square is the `goal`. From each square $i$, how many moves does it take **on average** until the token stands on the goal for the first time? From the goal itself this is 0.
- **Back.** The token stands on the goal and moves on. How many moves does it take on average until it is on the goal again? The first move counts too, and a move from the goal straight to the goal is a return after 1 move.

**Write `long_run(counts, goal)`.** `counts` is a whole-number array of shape `(n, n)`. Return the array of the `n` shares, the array of the `n` average steps, and the number `back`. The answers must be exact averages, not the result of playing. Do not change `counts`.

The program around your function reads the cases and prints the results.
