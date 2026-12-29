**Print a row that uses every number `1, 2, ..., n`, from `1` to `n`, exactly once such that no number is the average of two numbers on its two sides.** In other words, there must be no three positions `i < k < j` with `2 · row[k] = row[i] + row[j]`. The three need not be next to each other.

Every `n` has such a row. If there are several, print any one of them.

Write the function `arrange(n)` that returns the row. One input holds `t` separate cases.
