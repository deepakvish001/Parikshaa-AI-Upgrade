For every day, find how many days ago the **same** temperature reading last appeared.

`temp` holds one reading for each of `n` days.

**For each day `i`, find `i - j`, where `j` is the latest earlier day with the same reading.** If the reading never appeared before, the answer for that day is `-1`.

Write the function `daysSince(n, temp)` (in Python and C: `days_since`) that returns the `n` answers.
