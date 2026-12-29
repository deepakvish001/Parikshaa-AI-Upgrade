**Say whether the number `x` is in the tree, and how many tags are read while searching for it.**

- Bags sit on shelves joined like a family tree. Each shelf holds one bag with a tag number, and all numbers are different.
- Every bag on the **left** side below a shelf has a **smaller** number, and every bag on the **right** side a **larger** one.
- The search starts at the top shelf, reads its tag, and moves left or right until it finds `x` or there is no shelf to move to.

Write `findToken(n, val, left, right, x)` (in Python and C: `find_token`) that returns these two values.
