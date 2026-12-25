Nisha keeps the score sheet of a basketball match. She handles `q` instructions in order:

- `add name p`: write a new line that says player `name` scored `p` points.
- `cross`: the umpire objects. Cross out the **latest line that is not crossed out yet**. If no such line is left, nothing happens.

At the end only the lines that are not crossed out count. **Find the player with the most points, and that total.** If several players have the same highest total, choose the name that comes first in alphabetical order. If no line is left, the answer is `none 0`.

Write the function `bestScorer` (in Python and C: `best_scorer`) that returns the name and the total.
