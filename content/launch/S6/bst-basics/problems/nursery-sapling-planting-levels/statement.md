**For every sapling, in order, print the level where it is planted, or `0` if it is a repeat.**

- Each sapling has a tag number. The first one goes at the top, on level `1`.
- Every new sapling starts at the top. It goes left if its tag is smaller than the tag standing there, and right if larger.
- It is planted in the first empty spot it reaches, one level below the last sapling it passed.
- If it meets a sapling with **the same tag**, it is a repeat and is not planted.

Write `plantLevels(n, tags)` (in Python and C: `plant_levels`) that returns these `n` numbers.
