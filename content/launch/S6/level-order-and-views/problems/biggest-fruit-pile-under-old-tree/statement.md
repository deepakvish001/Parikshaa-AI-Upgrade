An old mango tree in the forest is drawn as forks. The first fork is right above the trunk. From every fork at most two branches grow: a **left** branch ends one step **west**, and a **right** branch ends one step **east**, at another fork.

Every fork carries some mangoes. In a storm all mangoes drop **straight down**, so mangoes from forks that are at the same east-west position land in one pile. The trunk position is `0`, west is negative and east is positive.

**Find the position of the biggest pile and the number of mangoes in it.** If several piles are equally big, take the one **nearest to the trunk**. If two such piles are equally near, take the **west** one.

Write the function `bestPile(root)` (in Python and C: `best_pile`) that returns the position and the mangoes as a list. Each node's number is its mango count.
