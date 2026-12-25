A radio array follows `n` sources through the night, at the minutes `0, 1, 2, ..., T`. At minute `t`, source `i` has signal level `b[i] + m[i]·t`. Levels may be negative.

At every minute the board shows **one** source: the one with the highest level at that minute. If several sources have that level, it shows the one with the **smallest number**.

**List the sources the board shows, in time order, each with the first minute it is shown.** A new entry is made only when the shown source changes.

Write the function `nightBoard(n, T, b, m)` (in Python and C: `night_board`) that returns the entries as pairs `(source, first minute)`.
