Count the pairs of pilots who are at the hub together on at least one day.

There are `n` pilots, and days are numbered `0, 1, 2, …` without end. Pilot `i` is at the hub on every day `d` with `d mod a_i = b_i`, so the visits repeat every `a_i` days.

**Return the number of pairs `i < j` for which such a common day exists.** Two pilots with the same `a` and `b` still form a pair.

Write the function `meetingPairs(a, b)` (in Python and C: `meeting_pairs`).
