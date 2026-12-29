**Count the lines of badge numbers that fit all the notes.** If none fits, the count is 0.

There are `n` dancers in a line, each with a non-negative integer badge. For every pair of neighbours `i` and `i + 1`, two numbers were written down: the **sum** `s[i]` of their badges and the bitwise **XOR** `x[i]` of their badges.

A line of badge numbers **fits** when every neighbouring pair gives exactly its written sum and XOR. The notes may contain a mistake, so there may be no such line. Two lines are different if some dancer's number differs.

Write the function `countLines(n, s, x)` (in Python and C: `count_lines`) that returns the count.
