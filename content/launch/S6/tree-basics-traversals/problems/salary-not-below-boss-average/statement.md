In a company, the head is at the top, and every employee has at most two people working directly under them, a left one and a right one. The **bosses above** an employee are all the people on the way from the head down to that employee, not counting the employee.

HR wants a list for a review. **Count the employees whose salary is not lower than the average salary of the bosses above them.** The average is exact, it is not rounded. A salary equal to the average is fine. The head has nobody above, so the head is always counted.

Write the function `countFair(root)` (in Python and C: `count_fair`) that returns the count. `root` is the top node; the tree is already built for you from the input.
