Count the employees whose salary is not lower than the average salary of the bosses above them.

- The head is at the top. Every employee has at most two people directly under them, a left one and a right one.
- The **bosses above** an employee are all people on the way from the head down to that employee, not counting the employee.
- The average is exact, not rounded. A salary equal to the average is fine.
- The head has nobody above, so the head is always counted.

**Return the count.**

Write the function `countFair(root)` (in Python and C: `count_fair`) that returns it. `root` is the top node; the tree is already built for you from the input.
