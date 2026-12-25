A college canteen runs a poll for next week's menu. There are `m` dishes, numbered `1` to `m`. Ballots arrive one after another, numbered `1` to `n`. A ballot has a student's number and 0 to 3 different dishes, from first choice to third.

- A new ballot of the same student **replaces** the older one completely.
- A ballot with 0 dishes takes the student's vote back.

Each dish has three numbers: how many current ballots put it first, second and third. **Rank all `m` dishes.** More first places rank higher; if equal, more second places; then more third places. If all three are equal, the dish that **reached its present three numbers earlier** ranks higher. If that is equal too, the smaller dish number ranks higher.

A dish reaches new numbers at ballot `t` only if at least one of its three numbers is different after ballot `t` than just before it. So a student who sends the same choice again changes nothing. A dish whose numbers never changed has time `0`.

Write the function `rankDishes(n, m, voters, ballots)` (in Python and C: `rank_dishes`) that returns the dishes, best first.
