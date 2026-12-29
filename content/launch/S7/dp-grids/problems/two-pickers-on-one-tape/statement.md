Two pickers go down a grid together; find the most beans they can collect.

The field has `n` rows and `m` columns. It is picked row by row, from the top row to the bottom row. In every row each picker stands in one column and picks the beans there.

- If the left picker is in column `a` and the right picker in column `b`, then **`low ≤ b - a ≤ high`** must be true in every row.
- They may choose any columns in the first row.
- From one row to the next, each picker moves at most one column left or right, or stays.

**Return the largest number of beans they can pick together.** If no pair of columns satisfies the rule, print `-1`.

Write the function `bestHarvest(beans, low, high)` (in Python and C: `best_harvest`) that returns it.
