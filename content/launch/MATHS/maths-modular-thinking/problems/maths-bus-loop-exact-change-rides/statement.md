A city bus goes round a loop of `n` stretches of road, numbered `0` to `n - 1`. After stretch `n - 1` comes stretch `0` again. On stretch `i` the conductor's cash box changes by `c[i]` rupees. The change can be negative, when he pays money out.

A **ride** is chosen by a starting stretch and a length from `1` to `n`: it covers that many stretches one after another, going round the loop. Two rides are different if the start or the length differs, so a full round counts once for each start.

A number is **divisible** by `k` if it equals `k · t` for some integer `t`, which can be negative or zero.

**Count the rides whose total change is divisible by `k`.**

Write the function `countRides(k, c)` (in Python and C: `count_rides`).
