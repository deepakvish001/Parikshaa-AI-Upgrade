**Write `plan(jobs, loaded, last)`**: after raw tables were loaded again, find which jobs must run again for which months, and in what order.

An electricity board builds use from readings, bills from use, and arrears from bills. After a new load the IT cell started all jobs together, and a report mixed old and new tables.

Every job makes one table, one month at a time. A job is a dict:

- `makes`: the name of its table, and of the job;
- `reads`: a list of `{"table": …, "ago": …}`. To make month `m` the job reads that table's month `m` minus `ago` months; `ago` 0 is the same month. A job may read its own table of an earlier month.

`loaded` goes from the name of a raw table to the months that were loaded again. No job makes a raw table.

A **run** is one job for one month, up to the month `last`.

- A run must be done again if a table month it reads was loaded again, or is made by a run that must be done again.
- It may start as soon as all runs that it reads from **and that must be done again** have ended.
- So the runs form **waves**: wave 1 holds every run that may start at once, wave 2 every run that may start when wave 1 has ended, and so on.

**Return a pair**, with the runs inside a list in any order:

- the list of waves, each a list of `(month, job)`;
- the list of runs that can never start, because they wait for themselves, directly or through others.

The given `add_months("2025-11", 3)` is `"2026-02"`; in `add_months(month, n)`, `n` may be negative. Months can be compared with `<`.
