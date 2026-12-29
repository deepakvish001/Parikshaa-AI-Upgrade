**Find the fewest commands after which both tokens stand on the same square.** Print `-1` if this can never happen.

- The board has `n` rows and `m` columns. `#` is blocked and `.` is free. A white token starts at `A` and a black token at `B`, both on free squares.
- Each command is `U`, `D`, `L` or `R`. The white token tries to move that way.
- The black token moves the same way for `U` and `D`, but **the opposite way for `L` and `R`**. Both move together.
- A token that would leave the board or enter a blocked square **stays where it is**, while the other still moves.
- Passing through each other does not count.

Write `meetMoves(board)` (in Python and C: `meet_moves`) that returns the number.
