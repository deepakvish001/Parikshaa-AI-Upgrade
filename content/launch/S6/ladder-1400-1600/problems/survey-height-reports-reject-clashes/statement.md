A rural road office wants the heights of `n` points. Nobody measures a height directly. Survey teams only report **differences**, and some reports are wrong. The office handles `q` lines in order:

- `1 a b d` is a report: point `b` is `d` metres higher than point `a` (`d` may be negative).
- `2 a b` is a question: how many metres higher is `b` than `a`?

A report **clashes** if the reports accepted before it already fix the difference of `a` and `b`, and fix it to a number other than `d`. A clashing report is thrown away. Every other report is accepted, even one that only repeats what is already known.

**Answer every question, using only accepted reports, with the difference or the word `unknown`. After all lines, give the number of reports thrown away.**

Write the function `heightReports(n, lines)` (in Python and C: `height_reports`) that returns the output lines as text.
