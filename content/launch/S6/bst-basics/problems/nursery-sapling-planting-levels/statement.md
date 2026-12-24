A forest nursery plants saplings one by one on a forked plot. Each sapling has a tag number. The first one goes at the top, on level `1`.

Every new sapling starts at the top. If its tag is smaller than the tag standing there, it goes left; if larger, it goes right. It keeps going until it finds an empty spot, and is planted there, one level below the last sapling it passed. If it meets a sapling with **the same tag**, it is a repeat and is not planted.

**For every sapling, in order, print the level where it is planted, or `0` if it is a repeat.**

Write the function `plantLevels(n, tags)` (in Python and C: `plant_levels`) that returns these `n` numbers.
