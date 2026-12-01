Behind the Govt. Higher Secondary School in Ratnagiri, a row of `n` brick pillars stands along the old wall. The pillars touch each other, each is 1 unit wide, and pillar `i` has height `h[i]` units (a height of `0` is just the ground).

In the monsoon, rain fills every dip between the pillars. Water stays above a pillar only if there is a **taller pillar somewhere on its left and somewhere on its right**: the water level above pillar `i` is

`min(tallest pillar on the left, tallest pillar on the right) - h[i]`,

counting pillar `i` itself on both sides, so the level is never negative. Water at the two ends runs off.

For example, the row `3 0 2 0 4 1` holds `3 + 1 + 3 = 7` units: above the two `0`s the water rises to `3` (the left wall), and above the `2` it rises 1 unit.

**For each row, print the total units of water held.**

Write a function `trappedWater(h)` (in Python and C: `trapped_water`). Fill the water in **flat layers with a stack**: scanning left and right from every pillar is too slow for `10^5` pillars. The total can pass `2^31`: use a 64-bit number.
