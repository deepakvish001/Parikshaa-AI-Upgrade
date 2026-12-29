**Choose which house sits on day 1. Find the smallest number of days needed to pass every bill, and that first house.**

- There are `k` houses, numbered `1` to `k`. One sits each day in fixed order: after house `1` comes `2`, and so on, and after house `k` comes `1` again.
- There are `n` bills. Bill `i` can be passed only by house `h_i`.
- There are `m` rules `u v`: bill `v` can be passed only after bill `u`.
- A sitting passes any number of bills of its own house, also several in one chain, one after the other.
- If several first houses give the same number of days, take the smallest one.
- If the bills can never all be passed, the answer is `-1`.

Write the function `planSittings(k, house, rules)` (in Python and C: `plan_sittings`).
