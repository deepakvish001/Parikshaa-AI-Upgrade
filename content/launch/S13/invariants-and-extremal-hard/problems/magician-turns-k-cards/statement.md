**Decide whether the row `a` can be turned into the row `b` by reversing exactly `k` neighbouring cards at a time.** There are `n` cards with numbers `a_1, a_2, ..., a_n`, and the wanted row is `b_1, b_2, ..., b_n`. Cards with the same number look exactly the same.

For example, with `k = 3` the row `5 1 2 7` can become `2 1 5 7` or `5 7 2 1`. You may repeat this any number of times, at any place where `k` cards fit. `k` never changes. Doing nothing is allowed.

Write `canReach(k, a, b)` (in Python and C: `can_reach`) that returns whether it is possible for one show.
