A fisher has `n` nets fixed along a river. Net `i` is at `x[i]` metres, and crabs eat `r[i]` fish from it **every minute** until the fisher hauls it in. His boat starts at position `s` at minute 0.

The river flows towards larger positions. Going towards a larger position, the boat takes **1 minute per metre**. Going towards a smaller position, against the current, it takes **2 minutes per metre**.

The boat hauls a net the moment it reaches it, and hauling takes no time. A net at position `s` is hauled at minute 0.

**Find the smallest total number of fish lost, over all nets, before every net is hauled.**

Write the function `leastLoss(s, x, r)` (in Python and C: `least_loss`) that returns it.
