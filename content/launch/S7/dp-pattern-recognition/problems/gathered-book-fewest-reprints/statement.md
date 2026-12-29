Change as few letters of `c` as possible so that it can be formed by interleaving `a` and `b`.

Two piles of pages have one letter on each page. The first reads `a` from top to bottom, and the second reads `b`. A stack is made by taking the top page of either pile again and again, until both are empty.

A helper made a stack that reads `c`. It has the right number of pages, but it may not be possible to get it that way. You may **print a page of the stack again** with any letter.

**Return the smallest number of pages to print again, so that the stack can be made from the two piles.**

Write the function `fewestReprints(a, b, c)` (in Python and C: `fewest_reprints`) that returns it.
