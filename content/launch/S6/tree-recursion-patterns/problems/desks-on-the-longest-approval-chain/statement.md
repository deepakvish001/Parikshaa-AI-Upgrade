Find the number of desks on the longest chain from the top desk of a binary tree downward.

- Every desk passes work to at most a left and a right desk below it. The head clerk's desk is the top.
- A **chain** starts at the top desk and goes down, one desk to a desk below it, as far as you like.
- Its length is the number of desks on it.

**Return the number of desks on the longest chain.**

Write the function `longestChain(root)` (in Python and C: `longest_chain`) that returns this number. `root` is the top desk; the tree is already built for you from the input.
