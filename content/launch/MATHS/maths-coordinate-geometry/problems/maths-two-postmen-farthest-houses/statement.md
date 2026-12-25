A town has straight lanes that run only east-west or north-south. So the walking distance between the points `(a, b)` and `(c, d)` is `|a − c| + |b − d|`. This is called the **Manhattan distance**.

There are `n` houses. House `i` is at `(x_i, y_i)` and is served by postman `p_i`. The post master wants to check two houses served by **different** postmen that are as far apart as possible.

**Find the largest Manhattan distance between two houses of different postmen.** If all houses have the same postman, the answer is `-1`. Two houses may stand at the same point.

Write the function `farthestHouses(n, x, y, p)` (in Python and C: `farthest_houses`) that returns this distance.
