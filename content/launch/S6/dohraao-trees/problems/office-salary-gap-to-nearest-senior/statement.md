An office has `n` employees. Employee `1` heads the office. Every other employee `i` has one direct boss `p` (`p < i`). The **bosses** of an employee are the direct boss, that boss's boss, and so on up to employee 1.

For an employee, the **gap** is the smallest difference between their salary and the salary of **any one of their bosses**. Employee 1 has no boss and no gap.

**Find the sum of the gaps of all employees.**

Write the function `totalGap(n, parent, salary)` (in Python and C: `total_gap`) that returns this sum.
