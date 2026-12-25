A college library keeps its book numbers in a binary search tree: every number in a node's left subtree is smaller than the node's number, and every number in its right subtree is larger. The librarian reads the numbers aloud in increasing order, one at a time, whenever a student asks.

**Build a cursor over the tree. It supports `has` (is any number still unread?) and `next` (read the smallest unread number).** Besides the tree itself, the cursor may hold only `O(height)` numbers, so do not copy the whole tree into a list.

Write the class `BookCursor` with the methods `next()` and `hasNext()` (in Python: `has_next`; in C: the functions `cursor_next` and `cursor_has_next`). `next()` returns `-1` when nothing is left.
