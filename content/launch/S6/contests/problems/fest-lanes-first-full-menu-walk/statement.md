A college fest has `n` food stalls, numbered `1` to `n`. There are `k` kinds of food, numbered `1` to `k`, and stall `i` sells only kind `f_i`. Several stalls may sell the same kind, and a kind may be sold nowhere.

At the start every stall is fenced off from all others. The volunteers then open `m` two-way lanes, **one by one**, in the order given. A **walkable region** is a set of stalls that you can all reach from each other through opened lanes. A single stall with no open lane is a region too.

**Find the smallest number of opened lanes after which some walkable region sells all `k` kinds of food.**

Write the function `firstLane(n, k, m, kind, a, b)` (in Python and C: `first_lane`) that returns this number. Lane `j` joins stalls `a[j]` and `b[j]`, and `kind[i]` is `f_i`.
