A post office keeps its parcels in a linked list, sorted by parcel number from smallest to largest. All numbers are different. Searching the chain is slow, so the postmaster wants the same numbers in a **binary search tree** that is **height-balanced**: at every node, the heights of the left and right subtrees differ by at most 1.

**Build such a tree from the list and return its preorder** (the node, then its left subtree, then its right subtree). In a search tree, every number in the left subtree is smaller than the node and every number in the right subtree is larger. If more than one tree is possible, any one is accepted.

Write the function `balancedPreorder(head)` (in Python and C: `balanced_preorder`) that gets the first node of the list and returns the preorder.
