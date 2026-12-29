**Find the smallest number of opened lanes after which some walkable region sells all `k` kinds of food.**

- There are `n` food stalls, numbered `1` to `n`, and `k` kinds of food, numbered `1` to `k`.
- Stall `i` sells only kind `f_i`. Several stalls may sell the same kind, and a kind may be sold nowhere.
- At the start no stalls are connected. `m` two-way lanes then open **one by one**, in the order given.
- A **walkable region** is a set of stalls that can all reach each other through opened lanes. A single stall with no open lane is a region too.

Write `firstLane(n, k, m, kind, a, b)` (in Python and C: `first_lane`) that returns this number. Lane `j` joins stalls `a[j]` and `b[j]`, and `kind[i]` is `f_i`.
