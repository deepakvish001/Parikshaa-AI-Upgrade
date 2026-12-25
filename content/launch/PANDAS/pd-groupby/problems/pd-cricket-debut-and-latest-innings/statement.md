A cricket league keeps one row for every time a player was picked for a match. The rows are **not** in date order.

Each row has `player`, `date` (text, `DD-MM-YYYY`), `match_no` and `runs`. `runs` is missing when the player did not get to bat.

**Write `first_and_last(df)`.** Return a DataFrame with columns `player`, `first`, `last`: for every player, the `runs` of their earliest row and of their latest row. One row per player, names in increasing order.

- The earlier row is the one with the earlier date. On the same date (two matches in a day), the smaller `match_no` is earlier.
- If `runs` is missing in that row, the answer stays missing. Do not take the runs of another row.

A player with one row has the same value in both columns.
