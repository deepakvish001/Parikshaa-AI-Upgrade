A town hall has one stage. `n` theatre troupes ask for it. Troupe `i` wants the stage from minute `start[i]` to minute `end[i]` and pays `fee[i]`. The hall manager either accepts a request fully or refuses it.

After one show ends, the stage needs `g` minutes of cleaning before the next show may start. So the next show can start at minute `end + g` or later. No cleaning is needed before the first show.

**Find the largest total fee the manager can collect.**

Write the function `bestFees(shows, g)` (in Python and C: `best_fees`) that returns it. Each show is `start, end, fee`.
