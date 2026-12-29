For every question, find the number of runs among the case numbers on a part of a shelf.

- A shelf has `n` boxes. Box `i` has case number `a_i`; several boxes may share a case.
- A question picks the boxes from position `l` to position `r`. Take the case numbers there, each once, sorted. Numbers that follow each other without a gap form one **run**. The numbers `2, 3, 4, 7, 9, 10` form 3 runs: `2-4`, `7` and `9-10`.

The `q` questions are locked. Question `j` is given as `x_j` and `y_j`. Let `last` be the answer to question `j - 1`, and `0` for the first. Then `l = ((x_j + last) mod n) + 1` and `r = ((y_j + last) mod n) + 1`. If `l > r`, swap them.

Write the function `countRuns(a, x, y)` (in Python and C: `count_runs`). **Return the answers in order.**
