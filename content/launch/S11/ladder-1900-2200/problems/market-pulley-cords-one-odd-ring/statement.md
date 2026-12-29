There are `n` stalls and `m` offers for cords: cord `i` joins stalls `u[i]` and `v[i]` and earns `w[i]` rupees a day. **Choose any set of offers to get the largest total daily earning**, under this rule for every group of stalls joined by the taken cords:

- A **ring** is a closed route that uses different cords and does not pass any stall twice.
- A group may have **at most one ring**.
- That ring must have an **odd** number of cords. So two cords between the same pair make a ring of 2 and are not allowed together.

Write the function `bestCords(n, u, v, w)` (in Python and C: `best_cords`) that returns it.
