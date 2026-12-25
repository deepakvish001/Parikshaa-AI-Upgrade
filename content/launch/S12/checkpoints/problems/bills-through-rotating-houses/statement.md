A state parliament has `k` houses, numbered `1` to `k`. One house sits each day, in a fixed rotation: after house `1` comes `2`, and so on, and after house `k` comes `1` again. You choose **which house sits on day 1**.

There are `n` bills, and bill `i` can be passed only by house `h_i`. There are `m` rules `u v`: bill `v` can be passed only after bill `u`. A sitting passes any number of bills of its own house, also several in one chain, one after the other.

**Find the smallest number of days needed to pass every bill, and the house that must sit on day 1.** If several first houses give the same number of days, take the smallest one. If the bills can never all be passed, the answer is `-1`.

Write the function `planSittings(k, house, rules)` (in Python and C: `plan_sittings`).
