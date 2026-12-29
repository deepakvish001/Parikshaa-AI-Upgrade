There is one weighing scale. `n` lots are already promised: lot `i` needs `d[i]` minutes and must be finished by minute `c[i]`. The scale starts at minute `0`, weighs one lot at a time in any order you choose, and never splits a lot.

A new lot needing `x` minutes arrives. A **promise** is a minute `T` such that all old lots can still be on time and the new lot is finished by minute `T`.

**For each question `x`, find the smallest minute `T` that can be promised.** The questions are separate: the new lot is not added to the old ones. Print `-1` if the old lots themselves cannot all be on time.

Write the function `promiseTimes(d, c, xs)` (in Python and C: `promise_times`) that returns one `T` for each question.
