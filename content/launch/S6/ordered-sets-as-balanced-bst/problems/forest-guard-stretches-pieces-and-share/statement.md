A path has `n` kilometres, numbered `1` to `n`, and `q` orders give ranges to guards. After each order, report the number of pieces and the kilometres held by that order's guard.

- At the start no kilometre has a guard.
- Order `l r g`: guard `g` now looks after every kilometre from `l` to `r`, both included. Whoever had them before loses them.
- A **piece** is a longest run of neighbouring kilometres with the same guard. A longest run with no guard also counts as one piece. So neighbouring runs of one guard are one piece, even if they came from different orders.

**After every order, give the number of pieces on the whole path, and the total kilometres that guard `g` of this order now looks after.**

Write the function `guardPath(n, orders)` (in Python and C: `guard_path`) that returns one pair for each order.
