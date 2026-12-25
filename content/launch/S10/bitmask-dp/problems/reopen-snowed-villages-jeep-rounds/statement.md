Snow has closed all `n` villages of a valley. Village `i` has `weight[i]` ration sacks to be checked. There are `m` two-way hill roads between the villages.

The officer opens the villages **one at a time**, in any order she likes. A road can be used when both its villages are open. Right after she opens a village, a jeep must check every sack in that village and in every open village that can be reached from it by usable roads, even sacks that were checked before. The cost of this step is the number of sacks checked.

**Find the smallest total cost of opening all the villages.**

Write the function `cheapestOpening(n, weight, roads)` (in Python and C: `cheapest_opening`) that returns this total.
