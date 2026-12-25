A trading team has one weighing scale. It has already promised `n` lots: lot `i` needs `d[i]` minutes on the scale and must be finished by minute `c[i]`. The scale starts at minute `0`, weighs one lot at a time, and the team may choose any order. A lot is never split.

Now a buyer walks in with a new lot that needs `x` minutes. The team wants to give a **promise**: a minute `T` such that all old lots can still be on time and the new lot is finished by minute `T`.

**For each question `x`, find the smallest minute `T` the team can promise.** The questions are separate: the new lot is not added to the old ones. Print `-1` if the old lots themselves cannot all be on time.

Write the function `promiseTimes(d, c, xs)` (in Python and C: `promise_times`) that returns one `T` for each question.
