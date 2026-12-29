Find the smallest repair cost that connects all `n` villages when no path may pass through a flooded village.

- There are `m` roads that can be repaired, each with a cost.
- A water tanker can drive into a **flooded** village, but cannot drive through it to go further. So a flooded village may have **at most one** repaired road.
- The tanker must be able to drive between every two villages using repaired roads.

**Return the smallest total repair cost of such a plan.** If there is no such plan, the answer is `-1`.

Write the function `floodPlan(n, flooded, roads)` (in Python and C: `flood_plan`) that returns this cost.
