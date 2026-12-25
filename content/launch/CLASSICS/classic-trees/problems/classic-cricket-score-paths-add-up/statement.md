A cricket analyst draws every way a match could have gone as a binary tree. Node `1` is the first over. Each child is one possible next over. The number on a node is the change in the team's **momentum** in that over, and it can be negative.

A **stretch** starts at any node and goes only downward, from parent to child, for one or more nodes. It may end anywhere.

**Return how many stretches have a total of exactly `k`.** Two stretches are different if they start or end at different nodes.

Write the function `countPaths(val, left, right, k)` (in Python and C: `count_paths`).
