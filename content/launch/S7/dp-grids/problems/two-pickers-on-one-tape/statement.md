A bean field has `n` rows and `m` columns. Two sisters pick it row by row, from the top row to the bottom row. In every row each of them stands in one column and picks the beans there. They hold the two ends of a measuring tape: if the left sister is in column `a` and the right sister in column `b`, then **`low ≤ b - a ≤ high`** must be true in every row. They may choose any columns in the first row. From one row to the next, each sister moves at most one column left or right, or stays.

**Find the largest number of beans they can pick together.** If no pair of columns fits the tape, print `-1`.

Write the function `bestHarvest(beans, low, high)` (in Python and C: `best_harvest`) that returns it.
