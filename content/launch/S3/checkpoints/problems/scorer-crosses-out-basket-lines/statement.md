Follow `q` instructions on a score sheet, then **find the player with the most points, and that total.**

- `add name p`: write a new line that says player `name` scored `p` points.
- `cross`: cross out the **latest line that is not crossed out yet**. If no such line is left, nothing happens.

Only the lines that are not crossed out count at the end. If several players have the same highest total, choose the name that comes first in alphabetical order. If no line is left, the answer is `none 0`.

Write the function `bestScorer` (in Python and C: `best_scorer`) that returns the name and the total.
