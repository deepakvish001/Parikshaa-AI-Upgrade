A forest path is `n` kilometres long, numbered `1` to `n`. At the start no kilometre has a guard. Then the ranger gives `q` orders, one after another.

Order `l r g` says: from now on, guard `g` looks after every kilometre from `l` to `r`, both included. Whoever had those kilometres before loses them.

A **piece** is a longest run of kilometres next to each other that have the same guard. A longest run with no guard also counts as one piece. So two neighbouring runs of the same guard are one piece, even if they came from different orders.

**After every order, give the number of pieces on the whole path, and the total number of kilometres that guard `g` of this order now looks after.**

Write the function `guardPath(n, orders)` (in Python and C: `guard_path`) that returns one pair for each order.
