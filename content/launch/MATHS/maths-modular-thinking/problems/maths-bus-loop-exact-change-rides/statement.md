A bus goes round a loop of `n` stretches, numbered `0` to `n - 1`; after stretch `n - 1` comes `0` again. On stretch `i` the cash box changes by `c[i]` rupees, which can be negative.

**Count the rides whose total change is divisible by `k`.**

- A **ride** is a starting stretch and a length from `1` to `n`: that many stretches one after another, going round the loop.
- Two rides are different if the start or the length differs, so a full round counts once for each start.
- A number is **divisible** by `k` if it equals `k · t` for some integer `t`, which can be negative or zero.

Write the function `countRides(k, c)` (in Python and C: `count_rides`).
