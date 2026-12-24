A puzzle board has `n` rows and `m` columns. `#` is a blocked square and `.` is free. A white token starts at `A` and a black token at `B`, both on free squares.

You give one command at a time: `U`, `D`, `L` or `R`. The white token tries to move that way. The black token moves the same way for `U` and `D`, but **the opposite way for `L` and `R`**. Both move together. A token that would leave the board or enter a blocked square **stays where it is**, while the other still moves.

**Find the fewest commands after which both tokens stand on the same square.** Passing through each other does not count. Print `-1` if this can never happen.

Write the function `meetMoves(board)` (in Python and C: `meet_moves`) that returns the number.
