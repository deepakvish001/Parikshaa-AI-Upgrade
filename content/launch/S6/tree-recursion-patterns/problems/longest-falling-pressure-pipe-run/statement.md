Find the number of joints in the longest falling run of a binary tree of water pipes.

- Every joint has a **water pressure**.
- A **run** is a walk along pipes that never uses a joint twice. It may go up and then down another pipe.
- A run is **falling** if, read from one of its ends to the other, the pressure at every next joint is **strictly smaller** than at the one before. The drop may be any amount.

**Return the number of joints in the longest falling run.**

Write the function `longestFallingRun(root)` (in Python and C: `longest_falling_run`) that returns this number. `root` is the joint at the pump house; the tree is already built for you from the input.
