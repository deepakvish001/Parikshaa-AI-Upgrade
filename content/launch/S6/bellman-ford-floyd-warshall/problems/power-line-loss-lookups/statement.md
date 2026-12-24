An electricity board has `n` substations and `m` power lines. A line joins two substations, works in both directions, and loses some units of power on the way. Power sent over several lines loses the sum of their losses.

The control room asks `q` questions: **what is the smallest loss with which power can go from substation `a` to substation `b`?** If no chain of lines joins them, the answer is `-1`.

Write the function `lossAnswers(n, lines, queries)` (in Python and C: `loss_answers`) that returns one answer for each question, in order.
