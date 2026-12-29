**For every line, find how many other lines it beats.** There are `n` metro lines, and for each of `m` months every line's total delay in minutes is known.

Line `x` **beats** line `y` if, in **at least `t`** of the `m` months, the delay of `x` was strictly smaller than that of `y`. The months need not be consecutive. When `t` is small, two lines can beat each other.

Write `linesBeaten(n, m, t, delay)` (in Python and C: `lines_beaten`) that returns the `n` answers in the order of the lines.
