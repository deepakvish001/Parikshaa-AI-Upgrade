A university library has `n` books out on loan, numbered `1` to `n`. Book `i` has `days[i]` days left. A loan is **late** when its days left become `0` or less.

Events happen one by one:

- `1 l r d`: `d` days are taken away from every loan among books `l` to `r` that is not late yet. The system sends one notice for every loan that becomes late in this event. A late loan is never counted again.
- `2 i d`: book `i` is returned and issued again with `d` days left. It is not late any more, whatever it was before.

**For every event of type `1`, find how many notices are sent.**

Write the function `overdueNotices(n, days, events)` (in Python and C: `overdue_notices`) that returns these counts in order.
