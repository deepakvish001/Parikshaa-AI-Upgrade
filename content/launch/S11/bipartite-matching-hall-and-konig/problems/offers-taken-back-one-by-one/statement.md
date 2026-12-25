A film shoot has `a` actors and `b` roles. There are `k` offers, numbered `1` to `k`. Offer `i` says that actor `x` may play role `y`.

A role goes to at most one actor, and an actor plays at most one role. Only offers that still stand can be used.

Then `q` offers are taken back, one at a time. The director may change the whole casting after each one.

**Find the largest number of roles that can be filled at the start, and again after each offer is taken back.**

Write the function `rolesAfterDrops(a, b, pairs, drops)` (in Python and C: `roles_after_drops`) that returns these `q + 1` numbers in order.
