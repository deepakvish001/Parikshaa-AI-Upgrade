A magician lays `n` cards in a row, face up. The numbers on the cards from left to right are `a_1, a_2, ..., a_n`. Several cards may have the same number, and such cards look exactly the same.

He knows only one trick. He puts his hand on **exactly `k` neighbouring cards** and reverses their order. For example, with `k = 3` the row `5 1 2 7` can become `2 1 5 7` or `5 7 2 1`. He can repeat the trick as often as he likes, each time at any place of the row where `k` cards fit. The value `k` never changes.

The audience asks for the row `b_1, b_2, ..., b_n`.

**Can the magician turn the row `a` into the row `b`?** Doing nothing is allowed too.

Write the function `canReach(k, a, b)` (in Python and C: `can_reach`) that returns whether it is possible for one show.
