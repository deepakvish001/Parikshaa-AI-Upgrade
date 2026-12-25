A country has `n` metro lines. For each of the last `m` months, the ministry wrote down the total delay of every line, in minutes.

Line `x` **beats** line `y` if, in **at least `t`** of the `m` months, the delay of `x` was strictly smaller than the delay of `y`. The months need not be next to each other. When `t` is small, two lines can even beat each other.

**For every line, find how many other lines it beats.**

Write the function `linesBeaten(n, m, t, delay)` (in Python and C: `lines_beaten`) that returns the `n` answers in the order of the lines.
