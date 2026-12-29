Give each of `n` papers its own day so that the total comfort score is as large as possible.

- There are `n` days, one paper each day.
- Holding paper `p` on day `d` scores `score[p][d]`.
- There are `m` rules: paper `a` must be held on an earlier day than paper `b`.

**Return the largest total score of a timetable that obeys every rule. If none can, the answer is `-1`.**

Write the function `bestTimetable(n, score, before)` (in Python and C: `best_timetable`). Bit `a` of `before[b]` is on if paper `a` must come earlier than paper `b`.
