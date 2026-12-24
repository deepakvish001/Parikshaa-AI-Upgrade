A family keeps its records as a binary tree: each member has at most two children, a left one and a right one. Every member has a different roll number. The top member is the oldest elder.

Two members, `a` and `b`, want a blessing from one person who is above **both** of them in the family. A member also counts as above himself. They want the **youngest** such person, that is, the one farthest down from the top.

**Find the roll number of that person.**

Write the function `commonElder(root, a, b)` (in Python and C: `common_elder`) that returns it.
