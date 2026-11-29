Both libraries store an ordered set as a **binary search tree** (BST). Each node holds 1 key; keys in its left subtree are smaller, keys in its right subtree bigger. To find x, start at the root and go left or right, so the cost is the height of the tree.

A plain BST can go badly wrong: insert 1, 2, 3 and so on up to n, and the tree becomes a chain of height n.

So GCC's `std::set` and `std::map` and Java's `TreeSet` and `TreeMap` all use a balanced BST, the **red-black tree**. Each node is red or black, under 2 rules: a red node has no red child, and every path from a node down to an empty spot passes the same number of black nodes. Together they keep the height at most 2 · log2(n + 1), about 40 for n = 10^6. Small local repairs called rotations restore the rules after each change; the trees stage covers them.

What this glimpse explains:

- **O(log n) always**, not on average; no crafted test can slow it down.
- **The next key is cheap:** the leftmost node of the right subtree, or an ancestor.
- **Memory:** each node stores the key, 3 pointers and a colour, about 40 bytes for an `int` in C++. Scattered nodes also make it a few times slower than a sorted `vector`.
