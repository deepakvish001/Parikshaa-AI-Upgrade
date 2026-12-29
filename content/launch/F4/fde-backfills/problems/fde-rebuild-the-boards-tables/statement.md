Each month a dozen jobs build the electricity board's tables: use from readings, bills from use, arrears from bills. April's readings have now been loaded again. Last time the IT cell started all jobs of April together, and the chairman's report was built from half old and half new tables.

Every job makes one table, and makes it for one month at a time. A job is a dict:

- `makes`: the name of its table, which is also the name of the job;
- `reads`: a list of `{"table": …, "ago": …}`. To make month `m` the job reads that table's month `m` minus `ago` months; `ago` 0 is the same month. A job may read its own table of an earlier month: May's arrears begin with April's.

A **run** is one job for one month. A run must be done again if one of the table months it reads was loaded again, or is made by a run that must be done again. Runs exist up to the month `last`, none after it.

A run may start as soon as all runs that it reads from **and that must be done again** have ended. So the runs form **waves**: wave 1 holds every run that may start at once, wave 2 every run that may start when wave 1 has ended, and so on.

**Write `plan(jobs, loaded, last)`.** `loaded` goes from the name of a raw table to the months that were loaded again. No job makes a raw table. Return a pair:

- the list of waves, each a list of `(month, job)`;
- the list of runs that can never start, because they wait for themselves, directly or through others.

The order inside a wave and inside the second list does not matter; the program sorts them. `add_months(month, n)` is given, for example `add_months("2025-11", 3)` is `"2026-02"`; `n` may be negative. Months can be compared with `<`.
