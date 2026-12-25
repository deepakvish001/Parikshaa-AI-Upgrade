For Diwali, the colony hangs lamps on a frame shaped like a binary tree. Node `1` is the top. Every node has a number on its lamp. The electrician wants one wire around the **outline** of the frame.

**Return the lamp numbers on the outline, in this order, and use each node only once.**

1. The top node.
2. The **left edge**, from top to bottom. It starts at the left child of the top. From each node it goes to the left child, or to the right child if there is no left child. Leaves are not part of this edge.
3. All **leaves** of the whole tree, from left to right. A leaf has no child.
4. The **right edge**, from bottom to top. It starts at the right child of the top. From each node it goes to the right child, or to the left child if there is no right child. Leaves are not part of this edge.

If the top has no left child, the left edge is empty. The same holds for the right side. A top with no child is printed once.

Write the function `treeOutline(val, left, right)` (in Python and C: `tree_outline`).
