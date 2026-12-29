**Is there a node in the big tree such that this node, with everything below it, is exactly the small tree?** Exactly means the same codes in the same places, with no node missing and no node extra.

Every node has a code (codes may repeat), and may have a left child and a right child.

Write the function `isBranch(n, val, left, right, m, sval, sleft, sright)` (in Python and C: `is_branch`) that returns `1` for yes and `0` for no.
