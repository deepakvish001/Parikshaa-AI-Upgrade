**Find the least rupees of height changes so that every neighbouring pair in a ring is within its limit.** `n` slabs lie in a ring: `1` next to `2`, `2` next to `3`, and so on, and `n` next to `1`. Slab `i` is `height[i]` cm high.

Heights of slab `i` and the slab after it may differ by at most `gap[i]` cm. So `gap[n]` is the limit for slabs `n` and `1`.

Any slab may be raised or lowered, 1 rupee per cm. New heights are whole numbers.

Write `ringCost(n, height, gap)` (in Python and C: `ring_cost`) that returns this cost.
