A grandmother draws her family as a tree. Every person has at most two children, left and right. A person's **branch** is that person together with all their descendants. Every person holds some old coins.

For each person, look at the branch of the left child and the branch of the right child, and add up the coins in each. **Count the people for whom the two totals are equal.** A missing child has a total of 0 coins, so a person with no children always counts. The person's own coins are on neither side.

Write the function `countBalanced(root)` (in Python and C: `count_balanced`) that returns the count. `root` is the top node; the tree is already built for you from the input.
