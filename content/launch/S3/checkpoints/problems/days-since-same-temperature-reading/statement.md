A weather station writes down one temperature reading every day, for `n` days. A scientist wants to know, for every day, how long ago the **same** reading appeared last.

**For each day `i`, find `i - j`, where `j` is the latest earlier day with the same reading.** If the reading never appeared before, the answer for that day is `-1`.

Write the function `daysSince(n, temp)` (in Python and C: `days_since`) that returns the `n` answers.
