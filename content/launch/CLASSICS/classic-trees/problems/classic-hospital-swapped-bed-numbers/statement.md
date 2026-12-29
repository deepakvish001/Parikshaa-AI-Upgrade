**Exchange two numbers back so that a binary search tree is a search tree again.** The numbers of **exactly two nodes were exchanged** by mistake; the links did not change. The program prints the two numbers that you had to move.

In a search tree, every number in the left subtree of a node is smaller than the node's number, and every number in the right subtree is larger. All numbers are different.

Write the function `repairTree(n, val, left, right)` (in Python and C: `repair_tree`) that repairs the numbers in `val` in place and returns nothing.
