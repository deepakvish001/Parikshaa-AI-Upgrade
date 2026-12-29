**Print the tags in the order in which a watchman marks the junctions.**

- Paths start at the watch post. At every junction at most two paths go deeper, each to another junction. Every junction has its own tag number.
- He marks a junction **when he first reaches it**.
- If two paths go on from it, he first finishes everything down the path to the **smaller tag**, then everything down the other. Left or right does not matter.

Write `watchRound(root)` (in Python and C: `watch_round`) that returns the tags as a list.
