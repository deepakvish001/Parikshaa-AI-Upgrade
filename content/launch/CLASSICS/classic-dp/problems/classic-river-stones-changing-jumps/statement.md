**Decide whether you can reach the last stone.** There are `n` stones in a straight line; positions are given in steps from the first stone, so the first one is at `0`. You start on it.

You jump only forward and only onto a stone. The first jump must be exactly `1` step long. After a jump of length `k`, the next jump must be `k - 1`, `k` or `k + 1` steps long. A jump must be at least `1` step long. Not every stone has to be used.

Write the function `canCross(stones)` (in Python and C: `can_cross`) that returns true or false.
