`n` stalls are joined by `n - 1` paths, and every stall can be reached from every other. A ball starts at some stall. Captains A and B take turns, A first. In a turn, the captain carries the ball along one path to a next stall that **has never held the ball**, the starting stall included. Whoever cannot do this loses. Both play as well as possible.

**Count the starting stalls from which A wins, and find the smallest of them.**

Write the function `winningStalls(n, paths)` (in Python and C: `winning_stalls`) that returns the count and the smallest stall.
