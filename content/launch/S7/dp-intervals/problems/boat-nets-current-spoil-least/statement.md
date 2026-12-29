Choose the order in which a boat hauls all the nets so that as few fish as possible are lost.

There are `n` nets on a river. Net `i` is at `x[i]` metres, and crabs eat `r[i]` fish from it **every minute** until it is hauled in. The boat starts at position `s` at minute 0.

- The river flows towards larger positions.
- Going towards a larger position takes **1 minute per metre**.
- Going towards a smaller position, against the current, takes **2 minutes per metre**.
- The boat hauls a net the moment it reaches it, and hauling takes no time. A net at position `s` is hauled at minute 0.

**Return the smallest total number of fish lost, over all nets, before every net is hauled.**

Write the function `leastLoss(s, x, r)` (in Python and C: `least_loss`) that returns it.
