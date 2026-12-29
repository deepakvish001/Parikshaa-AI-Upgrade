**Find the tip that needs the fewest branches to reach from the first fork. If several tie, take the leftmost.** Return its tag and the number of branches climbed.

- From every fork at most two branches go up, a left one and a right one, each to another fork.
- A fork with no branch going up is a **tip**.
- Every fork carries a tag number.

Write `nearestTip(root)` (in Python and C: `nearest_tip`) that returns these two numbers as a list.
