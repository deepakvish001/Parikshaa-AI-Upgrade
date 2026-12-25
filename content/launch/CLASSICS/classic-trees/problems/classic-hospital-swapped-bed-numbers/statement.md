A hospital keeps patient numbers in a **binary search tree**: every number in the left subtree of a node is smaller than the node's number, and every number in the right subtree is larger. All numbers are different. Last night, by mistake, the numbers of **exactly two nodes were exchanged**. The links of the tree did not change.

**Exchange those two numbers back, so that the tree is a search tree again.** The program prints the two numbers that you had to move.

Write the function `repairTree(n, val, left, right)` (in Python and C: `repair_tree`) that repairs the numbers in `val` in place and returns nothing.
