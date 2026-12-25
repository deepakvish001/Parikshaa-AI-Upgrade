`n` dancers stand in a line for the Navratri dandiya night. Each one wears a badge with a non-negative integer. A scorer walked along the line and, for every pair of neighbours `i` and `i + 1`, wrote down two numbers: the **sum** `s[i]` of their badges and the bitwise **XOR** `x[i]` of their badges.

The badges are now lost. A line of badge numbers **fits** the notes when every neighbouring pair gives exactly its written sum and XOR. The scorer may have made a mistake, so there may be no such line.

**Count the lines of badge numbers that fit all the notes.** Two lines are different if some dancer's number differs. If none fits, the count is 0.

Write the function `countLines(n, s, x)` (in Python and C: `count_lines`) that returns the count.
