**Find the position of the biggest pile of mangoes under a binary tree and the number of mangoes in it.**

- The first fork is above the trunk, at position `0`. A **left** branch ends one step **west** (negative) and a **right** branch one step **east** (positive).
- Every fork carries some mangoes. All drop **straight down**, so forks at the same east-west position make one pile.
- If several piles are equally big, take the one **nearest to the trunk**. If two such piles are equally near, take the **west** one.

Write `bestPile(root)` (in Python and C: `best_pile`) that returns the position and the mangoes as a list. Each node's number is its mango count.
