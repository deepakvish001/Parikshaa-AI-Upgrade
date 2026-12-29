From transition counts, return the long-run shares, the expected steps to a goal and the expected return time.

A token walks on `n` squares. `counts[i][j]` is how often it went from $i$ to $j$:

$$P_{ij} = \frac{\text{counts}_{ij}}{\sum_{k} \text{counts}_{ik}}$$

Self-moves are allowed, and every square can reach every other.

- **Shares** $s_j$ add to 1, and satisfy $s_j = \sum_i s_i P_{ij}$.
- **Steps:** from each square $i$, the mean moves until the token first stands on `goal` (0 from the goal).
- **Back:** starting at the goal, the mean moves until it is on the goal again. The first move counts, and a move from goal straight to goal is a return after 1 move.

**Write `long_run(counts, goal)`.** `counts` is a whole-number array `(n, n)`.

**Return the array of `n` shares, the array of `n` average steps, and `back`.** Exact averages, not simulation. Do not change `counts`.

The surrounding program reads the cases and prints the results.
