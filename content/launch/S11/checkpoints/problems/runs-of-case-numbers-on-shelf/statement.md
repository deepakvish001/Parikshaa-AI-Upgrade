An evidence warehouse has a long shelf with `n` boxes. Box `i` carries the case number `a_i`. Several boxes may belong to the same case.

An officer asks `q` questions. Each question picks the boxes from position `l` to position `r`. He writes down the case numbers found there, each one once, and sorts them. Numbers that follow each other without a gap form one **run**. For example, the numbers `2, 3, 4, 7, 9, 10` form 3 runs: `2-4`, `7` and `9-10`.

**For every question, find the number of runs.**

The questions are locked. Question `j` is given as two numbers `x_j` and `y_j`. Let `last` be the answer to question `j - 1`, and `0` for the first question. Then take `l = ((x_j + last) mod n) + 1` and `r = ((y_j + last) mod n) + 1`. If `l > r`, swap them.

Write the function `countRuns(a, x, y)` (in Python and C: `count_runs`) that returns the answers in order.
