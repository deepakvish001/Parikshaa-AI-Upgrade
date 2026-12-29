**Answer every question, using only accepted reports, with the difference or the word `unknown`. After all lines, give the number of reports thrown away.**

There are `n` points and `q` lines, handled in order:

- `1 a b d` is a report: point `b` is `d` metres higher than point `a` (`d` may be negative).
- `2 a b` is a question: how many metres higher is `b` than `a`?

A report **clashes** if the reports accepted before it already fix the difference of `a` and `b` to a number other than `d`. A clashing report is thrown away. Every other report is accepted, even one that only repeats what is known.

Write `heightReports(n, lines)` (in Python and C: `height_reports`) that returns the output lines as text.
