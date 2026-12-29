Rank `m` dishes, numbered `1` to `m`, from a poll. Ballots numbered `1` to `n` arrive in order, each with a student's number and 0 to 3 different dishes, first choice to third.

A new ballot of the same student **replaces** the older one. A ballot with 0 dishes takes the vote back.

Each dish has three numbers: how many current ballots put it first, second and third. **Rank all `m` dishes:** more first places, then more second, then more third. If all three are equal, the dish that **reached its present three numbers earlier** ranks higher, then the smaller dish number.

A dish reaches new numbers at ballot `t` only if one of its three numbers differs after ballot `t` from just before it. So repeating a choice changes nothing. A dish whose numbers never changed has time `0`.

Write the function `rankDishes(n, m, voters, ballots)` (in Python and C: `rank_dishes`) that returns the dishes, best first.
