A grandmother draws her family as a tree. Every person has at most two children, left and right. A person's **branch** is that person together with all their descendants. Every person holds some old coins.

For each person, add up the coins in the branch of the left child and in the branch of the right child. The **gap** is the larger total minus the smaller one. A missing child has a total of 0 coins. A person is **able to help** if the gap is **not more than the coins that this person holds**. The person's own coins are on neither side.

**Count the people who are able to help.** A person with no children has a gap of 0, so always counts.

Write the function `countCoverable(root)` (in Python and C: `count_coverable`) that returns the count. `root` is the top node; the tree is already built for you from the input.
