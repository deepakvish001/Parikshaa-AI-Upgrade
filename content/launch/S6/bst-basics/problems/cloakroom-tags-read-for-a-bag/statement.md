A railway cloakroom hangs its bags on shelves joined like a family tree. Each shelf holds one bag with a tag number, and all numbers are different. Every bag on the **left** side below a shelf has a **smaller** number, and every bag on the **right** side has a **larger** number.

A passenger gives the number `x`. The clerk starts at the top shelf, reads its tag, and moves left or right until he finds `x` or there is no shelf to move to.

**Say whether `x` is there, and how many tags the clerk reads.**

Write the function `findToken(n, val, left, right, x)` (in Python and C: `find_token`) that returns these two values.
