In a company, the head is at the top, and every employee has at most two people working directly under them, a left one and a right one. The **bosses above** an employee are all the people on the way from the head down to that employee, not counting the employee.

HR wants a list for a review. **Count the employees whose salary is not lower than the salary of any boss above them.** An equal salary is fine. The head has nobody above, so the head is always counted.

Write the function `countStandouts(root)` (in Python and C: `count_standouts`) that returns the count. `root` is the top node; the tree is already built for you from the input.
