Count the people in a binary family tree who have exactly one grandchild.

- Every person has at most two children, a left one and a right one.
- The **grandchildren** of a person are the children of that person's children.
- It does not matter how many children they have, or through which child the grandchild comes.

**Return the count.**

Write the function `oneGrandchild(root)` (in Python and C: `one_grandchild`) that returns it. `root` is the top node; the tree is already built for you from the input.
