A dance troupe has `n` dancers, all of **different heights**. For the last pose they stand in one line, from left to right.

Every step from a dancer to the next one is either a **rise** (the next dancer is taller) or a **fall** (the next dancer is shorter). The choreographer does not like long slopes: there may be **at most `a` rises in a row** and **at most `b` falls in a row**.

**Count the lines that follow both limits.** The count can be huge, so return it modulo `1000000007`.

Write the function `countLines(n, a, b)` (in Python and C: `count_lines`).
