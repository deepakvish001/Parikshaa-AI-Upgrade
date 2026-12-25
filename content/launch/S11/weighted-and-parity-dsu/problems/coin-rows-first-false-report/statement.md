A museum keeps `n` coins in one long row, at places `1` to `n`. Their weights are not known. To save time, a weighing machine compares two whole stretches of the row at once. You read `q` lines from its printout:

- `1 a b len d` is a report: for **every** `i` from `0` to `len - 1`, the coin at place `b + i` is exactly `d` mg heavier than the coin at place `a + i`. The two stretches may overlap.
- `2 a b` is a question: how many mg heavier is the coin at place `b` than the coin at place `a`?

The machine may break. A report is **false** if no weights can obey it together with all earlier reports. After a false report nothing on the printout can be trusted.

**Answer every question that comes before the first false report, using only the lines above it. Then print the line number of the first false report, or `0` if there is none.** Lines are numbered from 1. An answer is a number, or `?` if the reports do not fix it. Weights may be any real numbers.

Write the function `blockReports(n, lines)` (in Python and C: `block_reports`) that returns the output lines as text.
