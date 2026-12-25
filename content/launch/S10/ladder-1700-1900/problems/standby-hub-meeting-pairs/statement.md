A crew office has `n` pilots. Days are numbered `0, 1, 2, …` without end. Pilot `i` is at the hub on every day `d` with `d mod a_i = b_i`. So the visits repeat every `a_i` days.

**Count the pairs of pilots `i < j` for which there is at least one day when both are at the hub.** Two pilots with the same `a` and `b` still form a pair.

Write the function `meetingPairs(a, b)` (in Python and C: `meeting_pairs`) that returns the number of pairs.
