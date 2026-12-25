The embroidery market has `n` stalls. There are `m` offers for pulley cords that carry cloth between two stalls. Cord `i` joins stalls `u[i]` and `v[i]` and earns `w[i]` rupees a day. You may take any set of offers.

Look at each group of stalls joined together by the taken cords. A **ring** is a closed route that uses different cords and does not pass any stall twice. The pulleys allow **at most one ring in each group**, and that ring must have an **odd** number of cords (so two cords between the same pair make a ring of 2 and are not allowed together).

**Find the largest total daily earning.**

Write the function `bestCords(n, u, v, w)` (in Python and C: `best_cords`) that returns it.
