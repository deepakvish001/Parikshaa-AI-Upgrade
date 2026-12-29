Count the winning first moves in a flower plucking game.

- There are `n` beds; bed `i` has `a[i]` marigolds.
- Sana and Dev take turns, Sana first.
- A turn picks **one bed** and plucks **at least 1 and at most `k`** flowers from it (not more than it has).
- A player who cannot pluck loses. Both play as well as possible.

A **winning first move** is a pair (bed, number of flowers) after which Sana is sure to win.

**Count the winning first moves, and find the smallest number of flowers used by any of them.** If there is none, both answers are `0`.

Write the function `winningPlucks(k, a)` (in Python and C: `winning_plucks`) that returns the count and the smallest number.
