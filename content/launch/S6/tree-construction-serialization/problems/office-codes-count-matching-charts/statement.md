Count the different binary trees that give exactly two lists of codes, modulo `1000000007`.

A chart starts with one head desk. Every desk has at most one **left** and one **right** helper desk. Every desk carries a **post code**, and many desks may share a code.

- Clerk one wrote a desk first, then all desks on its left side, then all on its right side.
- Clerk two wrote all desks on the left side, then the desk, then all on the right side.
- The clerks may have made mistakes.

**Return the number of charts that give exactly these two lists, modulo `1000000007`.** Two charts differ if their shapes differ or some place holds a different code. If none fits, the answer is `0`.

Write the function `countCharts(first, second)` (in Python and C: `count_charts`).
