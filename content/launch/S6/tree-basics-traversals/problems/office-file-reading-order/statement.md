Print the employee numbers in the order in which they read a file. Each person has at most a left junior and a right junior.

- A person reads the file first.
- Then it goes to the whole team under the left junior.
- Only after that whole team has finished does it go to the whole team under the right junior.
- Every team follows the same rule inside itself. A missing junior is skipped.

**Return the employee numbers in reading order.**

Write the function `readOrder(root)` (in Python and C: `read_order`) that returns them as a list. `root` is the top node; the tree is already built for you from the input.
