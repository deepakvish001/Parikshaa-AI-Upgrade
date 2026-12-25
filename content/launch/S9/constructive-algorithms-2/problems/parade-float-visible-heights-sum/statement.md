For the Dussehra parade, `n` children with heights `1, 2, ..., n` stand one behind another on a float. The judge looks from the front. He **sees** a child only if that child is taller than everyone standing in front.

The organiser wants the judge to see **exactly `m` children**, and the heights of the seen children must add up to **exactly `k`**.

**Give the line from front to back, or say that no line works.** If many lines work, give the lexicographically smallest one: at the first place where two lines differ, the smaller height wins.

Write the function `floatLine(n, m, k)` (in Python and C: `float_line`) that returns the `n` heights, or an empty list (in C: `0`) when no line works.
