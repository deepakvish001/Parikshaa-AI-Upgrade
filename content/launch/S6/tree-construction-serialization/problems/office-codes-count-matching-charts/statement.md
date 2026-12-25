An office chart is a tree. It starts with one head desk, and every desk has at most one **left** helper desk and one **right** helper desk. Every desk carries a **post code**, and many desks may carry the same code.

The chart was lost. Two clerks had copied only the post codes.

- Clerk one wrote a desk first, then all desks on its left side, then all on its right side.
- Clerk two wrote all desks on the left side, then the desk, then all on the right side.

The clerks may have made mistakes. **Count the different charts that give exactly these two lists of codes**, modulo `1000000007`. Two charts are different if their shapes differ or if some place holds a different code. If no chart fits, the answer is `0`.

Write the function `countCharts(first, second)` (in Python and C: `count_charts`).
