**Write `first_and_last(df)`.** `df` has `player`, `date` (text, `DD-MM-YYYY`), `match_no` and `runs`, and the rows are **not** in date order. Return a DataFrame with columns `player`, `first`, `last`: for every player, the `runs` of their earliest row and of their latest row. One row per player, names in increasing order.

- The earlier row is the one with the earlier date. On the same date (two matches in a day), the smaller `match_no` is earlier.
- `runs` is missing when the player did not bat. If it is missing in that row, the answer stays missing; do not take the runs of another row.

A player with one row has the same value in both columns.
