Find each hen's longest and current egg-laying streak.

`df` has the columns `hen`, `day`, `eggs`: on day `day`, hen `hen` laid `eggs` eggs. The rows are **in no order**, some days have no row for a hen, and a hen has at most one row per day.

A **streak** is a set of days with numbers that follow each other (like 4, 5, 6), where the hen has a row on every one of them with `eggs` above 0. A row with 0 eggs ends a streak, and so does a day without a row.

**Write `laying_streaks(df)`.** **Return a DataFrame** with one row per hen, **hens in alphabetical order**, with the columns:

- `hen`
- `longest`: the length of the hen's longest streak, `0` if she never laid.
- `current`: the length of the streak that ends on the hen's **latest** recorded day, `0` if she laid no egg that day.
