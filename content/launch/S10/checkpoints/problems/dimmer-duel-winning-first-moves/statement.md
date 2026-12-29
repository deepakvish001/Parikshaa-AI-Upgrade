Count the first moves that let Meera win, however her partner plays.

- There are `n` dimmers. Dimmer `i` shows level `a[i]`.
- Two players move in turns. A move picks **one** dimmer at level `x` and turns it down to `y`, with `y < x` and `2·y ≥ x`. So level `1` can never be turned.
- The player who cannot move **loses**.
- Meera moves first. A move is **winning** if, after it, she wins however the partner plays.

**Count Meera's winning first moves.** Two moves differ if they pick different dimmers or set a different new level.

Write the function `winningMoves(a)` (in Python and C: `winning_moves`) that returns the count.
