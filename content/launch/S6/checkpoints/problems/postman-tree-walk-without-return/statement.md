A village has `n` houses joined as a tree by lanes. The post office is house `1`. Every other house `i` has a lane to house `up[i]`, where `up[i] < i`.

Today `k` houses have letters. The postman starts at the post office and must visit all of these houses. He does **not** need to come back. Walking one lane, in either direction, counts as `1`.

**Find the smallest number of lane walks he needs.**

Write the function `shortestWalk(n, up, letters)` (in Python and C: `shortest_walk`).
