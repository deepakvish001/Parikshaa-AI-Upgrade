`n` coins stand at places `1` to `n` with unknown weights. You read `q` lines:

- `1 a b len d` is a report: for **every** `i` from `0` to `len - 1`, the coin at place `b + i` is exactly `d` mg heavier than the coin at place `a + i`. The two stretches may overlap.
- `2 a b` asks how many mg heavier the coin at place `b` is than the one at `a`.

A report is **false** if no weights can obey it together with all earlier reports.

**Answer every question before the first false report, using only the lines above it. Then print the line number of the first false report, or `0` if there is none.** Lines are numbered from 1. An answer is a number, or `?` if the reports do not fix it. Weights may be any real numbers.

Write the function `blockReports(n, lines)` (in Python and C: `block_reports`) that returns the output lines as text.
