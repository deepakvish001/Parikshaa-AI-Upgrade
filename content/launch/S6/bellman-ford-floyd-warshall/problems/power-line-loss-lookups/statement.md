Answer `q` questions: **what is the smallest loss with which power can go from substation `a` to substation `b`?**

- There are `n` substations and `m` power lines.
- A line joins two substations, works in both directions, and loses some units of power.
- Power sent over several lines loses the sum of their losses.

If no chain of lines joins `a` and `b`, the answer is `-1`.

Write `lossAnswers(n, lines, queries)` (in Python and C: `loss_answers`) that returns one answer for each question, in order.
