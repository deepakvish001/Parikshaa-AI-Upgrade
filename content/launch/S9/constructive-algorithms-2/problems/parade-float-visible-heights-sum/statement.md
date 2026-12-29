**Give the line from front to back in which exactly `m` children are seen and their heights add up to exactly `k`, or say that no line works.** If many lines work, give the lexicographically smallest one: at the first place where two lines differ, the smaller height wins.

- `n` children with heights `1, 2, ..., n` stand one behind another.
- The judge looks from the front and **sees** a child only if that child is taller than everyone standing in front.

Write the function `floatLine(n, m, k)` (in Python and C: `float_line`) that returns the `n` heights, or an empty list (in C: `0`) when no line works.
