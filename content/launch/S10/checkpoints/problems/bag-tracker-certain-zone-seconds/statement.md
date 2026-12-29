Count the seconds at which the bag's zone is certain.

- Zones are `1, 2, ..., m` in one line. The tracker should write the bag's zone each second for `n` seconds.
- In one second the bag **stays or moves to the next or previous zone**.
- Missed seconds are written as `0`.

A second is **certain** if every possible true journey that agrees with the log has the bag in the same zone then. Written seconds count too.

**Count the certain seconds.** If no journey agrees with the log, answer `-1`.

Write the function `certainSeconds(n, m, log)` (in Python and C: `certain_seconds`).
