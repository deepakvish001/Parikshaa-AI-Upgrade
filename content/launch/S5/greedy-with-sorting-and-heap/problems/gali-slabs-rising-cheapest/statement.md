In an old part of Varanasi, a narrow gali climbs from the main road to a temple. It is paved with `n` stone slabs in a row. Slab `i` (counting from the road) is `a[i]` centimetres high.

The municipal engineer wants the gali to be safe for the elderly: walking from the road to the temple, a slab must **never be lower** than the slab before it. So the new heights `b[0], b[1], ..., b[n-1]` must satisfy `b[0] ≤ b[1] ≤ ... ≤ b[n-1]`. Equal heights next to each other are fine.

The workers can raise a slab (by adding mortar) or lower it (by chiselling). Changing a slab's height by 1 centimetre, up or down, costs ₹1. So the total cost is `|a[0] - b[0]| + |a[1] - b[1]| + ... + |a[n-1] - b[n-1]|`. The new heights may be any whole numbers.

**For each gali, print the smallest total cost.**

If the slabs are already non-decreasing, the answer is 0.

There are `t` galis (test cases). Write the function `cheapestCost(a)` (in Python and C: `cheapest_cost`) that returns the answer for one gali. With up to `10^5` slabs of up to `10^5` different heights, a table over every slab and every height is too slow. The cost can pass `2^31`: use 64-bit integers.
