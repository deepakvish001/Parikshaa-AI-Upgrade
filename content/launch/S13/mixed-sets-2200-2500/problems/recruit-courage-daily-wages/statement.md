A desert fort trains new sentries for `n` days. Day `i` has a drill level `aim[i]` and a step `step[i]`. Every recruit starts with courage `0`. On each day of service the courage moves toward the level of the day, by at most the step of the day:

- below `aim[i]`, it grows by `step[i]`, but it stops at `aim[i]`;
- above `aim[i]`, it falls by `step[i]`, but it stops at `aim[i]`;
- equal to `aim[i]`, it stays.

In the evening the recruit is paid as many coins as his courage has **after** that day's drill.

You get `q` questions. In question `l r`, a recruit joins on the morning of day `l` with courage `0`, serves on the days `l, l + 1, ..., r`, and then leaves. **For each question, find the total number of coins this recruit is paid.** The questions do not affect each other.

Write the function `totalWages(aim, step, questions)` (in Python and C: `total_wages`) that returns the answers in the order of the questions.
