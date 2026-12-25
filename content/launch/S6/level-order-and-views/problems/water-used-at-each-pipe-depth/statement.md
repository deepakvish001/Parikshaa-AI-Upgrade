A water line starts at the joint below the village tank. From every joint at most two pipes go further, a left one and a right one, and each ends at another joint. Every joint has a tap, and you know how many buckets are drawn there each day.

The **depth** of a joint is the number of pipes between it and the first joint. The first joint has depth 0.

**For every depth, add up the buckets drawn at all joints of that depth.** Give the totals from depth 0 downwards.

Write the function `depthTotals(root)` (in Python and C: `depth_totals`) that returns the totals as a list. Each node's number is its bucket count.
