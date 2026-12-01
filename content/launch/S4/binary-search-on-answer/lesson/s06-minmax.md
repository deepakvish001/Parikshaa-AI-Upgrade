A very common shape: you split or group the input, every group has a cost, and the problem asks to **make the largest cost as small as possible**. Typical words: "the smallest possible maximum", "the least capacity", "the shortest longest walk".

Write it as a first true: **"can every group have cost at most x?"** A bigger x only makes this easier, so it is F...F T...T. The check is a greedy that **makes each group as big as it can** while its cost stays at most x, and counts the groups.

**Water tanks.** Houses stand on a lane at `3 41 9 17 30 52 25 60 48` metres. We can put k = 3 water tanks anywhere, and want the longest walk from a house to its nearest tank to be as short as possible.

- **Decision:** with a longest walk of d, are 3 tanks enough?
- **Check:** sort the houses. The leftmost house not yet served gets a tank exactly d metres to its right. That tank serves every house up to 2d metres from that first house. Repeat, and count the tanks.
- **Why the greedy is right:** the leftmost unserved house needs some tank within d of it. Putting that tank as far right as allowed, at house + d, serves every house the other choices serve, and maybe more. That is an exchange: swap any plan's first tank for ours, and the plan stays valid.
- **Range:** `lo = 0` (every house has its own tank) and `hi` = last house - first house (1 tank at the first house + `hi` reaches everyone).

| d | 6 | 7 | 8 | 9 |
|---|---|---|---|---|
| tanks needed | 4 | 4 | 3 | 3 |

So d = 8: tanks at 11, 33 and 56. Worked example 3 prints that, and checks it against every way to split the 9 sorted houses into at most 3 blocks.

The same shape covers loading parcels into vans in a fixed order (the smallest capacity), splitting chapters among readers (the smallest largest block), or cutting a road into k legs (the shortest longest leg). In each one the check is "**make a group as big as it can be, then start the next group**". Only the cost of a group changes.
