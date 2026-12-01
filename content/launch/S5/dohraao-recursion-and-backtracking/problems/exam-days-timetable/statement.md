Arora sir runs a coaching institute in Kota. Every month there is a **test week** of `k` days, numbered `1` to `k`. This month there are `n` test papers, numbered `1` to `n`, and each paper must be held on **exactly one** day.

Two rules make the timetable hard:

- **Free days.** The big hall is not free every day for every paper (some days it is booked for other batches). For each paper you get the list of days on which it may be held.
- **Clashes.** Some pairs of papers are written by the same batch of students. Two papers that clash can **not** be on the same day. Papers that do not clash may share a day; there is no limit on papers per day.

Arora sir has set the free days and the clashes so that **exactly one** timetable follows both rules.

**Print that timetable: for each paper, the day it is held on.**

Write a function `planDays(allowed)` (in Python and C: `plan_days`) that finds the day of every paper. In the code, `allowed[v]` is the set of free days of paper `v`, kept as bits (bit `d - 1` is on when day `d` is free).

There can be up to 120 papers and 4 days, so there are up to `4^120` ways to give each paper a free day. The tests include timetables where a careless search goes wrong at the start and only finds out at the very end.
