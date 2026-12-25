The night shift is slow, so two airfield electricians play a game on the `n` dimmers of the apron lamps. Dimmer `i` shows the level `a[i]`.

They move in turns. In one move a player picks **one** dimmer showing level `x` and turns it down to a lower level `y`. The new level may not be less than half of the old one: `2·y ≥ x` and `y < x`. So a dimmer at level `1` can never be turned again. The player who cannot move **loses**.

Meera moves first. A move of hers is **winning** if, after it, she wins the game however her partner plays.

**Count Meera's winning first moves.** Two moves are different if they pick different dimmers or set a different new level.

Write the function `winningMoves(a)` (in Python and C: `winning_moves`) that returns the count.
