In a Ratnagiri orchard, `n` stone slabs lie in a ring round an old mango tree. Slab `1` is next to slab `2`, slab `2` is next to slab `3`, and so on, and slab `n` is next to slab `1` again. Slab `i` is now `height[i]` cm high.

A cart must be able to roll round the whole ring. For this, the heights of slab `i` and the slab after it may differ by at most `gap[i]` cm. The slab after slab `n` is slab `1`, so `gap[n]` is the limit for these two.

A mason can raise or lower any slab. Every cm of change on one slab costs 1 rupee. The new heights must be whole numbers.

**Find the least number of rupees after which the cart can roll round the ring.**

Write the function `ringCost(n, height, gap)` (in Python and C: `ring_cost`) that returns this cost.
