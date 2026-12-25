Behind the village of Kheri, a river has `n` stones in a straight line across it. Stone positions are given in steps from the first stone, so the first one is at `0`. Chhotu stands on the first stone and wants to reach the **last** one.

He jumps only forward and only onto a stone, never into the water. His first jump must be exactly `1` step long. After a jump of length `k`, the next jump must be `k - 1`, `k` or `k + 1` steps long. A jump must be at least `1` step long.

**Decide whether Chhotu can reach the last stone.** He does not have to use every stone.

Write the function `canCross(stones)` (in Python and C: `can_cross`) that returns true or false.
