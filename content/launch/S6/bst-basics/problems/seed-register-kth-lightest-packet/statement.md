The village seed bank writes its packets in a tree-shaped register, one weight per entry, all weights different. Below every entry, the **left** side holds only lighter packets and the **right** side only heavier ones.

The bank gives the lightest packets away first. A farmer is `k`-th in the line and every farmer before him takes one packet.

**Find the weight of the packet the farmer gets: the `k`-th smallest weight.**

Write the function `kthWeight(n, val, left, right, k)` (in Python and C: `kth_weight`) that returns it.
