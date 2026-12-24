Forest paths start at the watch post. At every junction at most two paths go deeper, and each leads to another junction. Every junction has its own tag number.

A watchman walks them all. He marks a junction **when he first reaches it**. If two paths go on from it, he first finishes everything down the path that leads to the **smaller tag**, then everything down the other one. Whether a path is left or right does not matter.

**Print the tags in the order in which he marks them.**

Write the function `watchRound(root)` (in Python and C: `watch_round`) that returns the tags as a list.
