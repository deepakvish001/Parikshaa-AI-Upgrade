Simulate a matching game on a shelf with `R` rows and `C` columns, and return the shelf when it stops.

Each cell holds one sweet, shown by a capital letter, or is empty, shown by `.`. The game goes in rounds:

1. Mark every sweet that lies in a row or a column run of **three or more equal sweets** next to each other. One sweet can belong to a row run and a column run.
2. Remove all marked sweets **at the same time**.
3. In every column, the sweets that are left fall straight down, keeping their order. The empty cells end up on top.

Rounds repeat until a round marks nothing. Empty cells never form a run.

**Find the shelf when the game stops.**

Write the function `crush(board)` that takes the rows from top to bottom and returns the final rows.
