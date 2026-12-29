`n` pillars of width 1 stand touching in a row, and pillar `i` has height `h[i]` (`0` is just ground). Rain fills the dips. The water level above pillar `i` is

`min(tallest pillar on the left, tallest pillar on the right) - h[i]`,

counting pillar `i` itself on both sides, so it is never negative. Water at the ends runs off. For example, `3 0 2 0 4 1` holds `3 + 1 + 3 = 7` units.

**For each row, print the total units of water held.**

Write a function `trappedWater(h)` (in Python and C: `trapped_water`). Fill the water in **flat layers with a stack**: scanning left and right from every pillar is too slow for `10^5` pillars. The total can pass `2^31`: use a 64-bit number.
