**For each question `l r`, find the total coins paid to a recruit who serves from day `l` to day `r`.** There are `n` days; day `i` has a level `aim[i]` and a step `step[i]`.

The recruit serves days `l, l + 1, ..., r` and starts with courage `0`. Each day the courage moves toward the level of the day by at most the step:

- below `aim[i]`, it grows by `step[i]` but stops at `aim[i]`;
- above `aim[i]`, it falls by `step[i]` but stops at `aim[i]`;
- equal to `aim[i]`, it stays.

Each evening the recruit is paid coins equal to the courage **after** that day. The `q` questions are independent.

Write `totalWages(aim, step, questions)` (in Python and C: `total_wages`) that returns the answers in order.
