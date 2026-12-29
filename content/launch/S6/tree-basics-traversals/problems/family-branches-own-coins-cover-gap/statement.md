Count the people in a binary family tree whose own coins are at least the gap between their two branches.

- Every person has at most two children, left and right, and holds some coins.
- A person's **branch** is that person and all their descendants.
- For each person, total the coins in the left child's branch and in the right child's branch. A missing child has 0.
- The **gap** is the larger total minus the smaller one. The person's own coins are on neither side.
- A person is **able to help** if the gap is **not more than their own coins**.

**Return how many people are able to help.** A person with no children has gap 0, so always counts.

Write the function `countCoverable(root)` (in Python and C: `count_coverable`) that returns the count. `root` is the top node; the tree is already built for you from the input.
