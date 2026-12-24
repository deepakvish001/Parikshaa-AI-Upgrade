A forest guard has mapped an old tree as forks. Climbing starts at the first fork. From every fork at most two branches go up, a left one and a right one, each to another fork. A fork with no branch going up is a **tip**. Every fork carries a tag number.

The guard must tie a camera at a tip, and he wants to climb as few branches as possible.

**Find the tip that needs the fewest branches to reach. If several tips need the same number, take the leftmost of them.** Return its tag and the number of branches climbed.

Write the function `nearestTip(root)` (in Python and C: `nearest_tip`) that returns these two numbers as a list.
