Give every test paper an allowed day so that clashing papers are never on the same day.

There are `n` papers and `k` days, numbered `1` to `k`. Each paper is held on **exactly one** day.

- For each paper you get the list of days it may be held on.
- Some pairs **clash** and cannot share a day. Other papers may share; a day has no limit.

Exactly **one** timetable follows both rules.

**Print the day of each paper.**

Write `planDays(allowed)` (in Python and C: `plan_days`). In code, `allowed[v]` is the set of free days of paper `v` as bits (bit `d - 1` on when day `d` is free).

With up to 120 papers and 4 days there are up to `4^120` choices, and tests include cases where a careless search goes wrong early and finds out only at the end.
