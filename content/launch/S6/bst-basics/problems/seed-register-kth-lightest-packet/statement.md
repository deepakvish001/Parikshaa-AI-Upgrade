**Find the `k`-th smallest weight in a search tree.**

- Each entry of the tree is one seed packet with a weight. All weights are different.
- Below every entry, the **left** side holds only lighter packets and the **right** side only heavier ones.
- The lightest packets are given away first, so this is the packet the `k`-th farmer in the line gets.

Write `kthWeight(n, val, left, right, k)` (in Python and C: `kth_weight`) that returns it.
