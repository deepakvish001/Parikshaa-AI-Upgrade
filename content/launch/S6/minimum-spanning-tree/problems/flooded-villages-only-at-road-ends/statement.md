There are `n` villages and `m` roads that can be repaired. Some villages are still **flooded**: a water tanker can drive into such a village, but cannot drive through it to go further. So in the repaired plan, a flooded village may have **at most one** repaired road.

The tanker must be able to drive between every two villages using repaired roads.

**Find the smallest total repair cost of such a plan.** If there is no such plan, the answer is `-1`.

Write the function `floodPlan(n, flooded, roads)` (in Python and C: `flood_plan`) that returns this cost.
