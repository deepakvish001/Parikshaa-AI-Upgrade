**For each question, find how many lamps are on at the end.**

Lamps are numbered `1` to `n` and all are **off**. Three switch boards are used once each, in this order:

1. The first board **flips** every lamp whose number is a multiple of `a` (off becomes on, on becomes off).
2. The second board **turns off** every lamp whose number is a multiple of `b`. It never turns a lamp on.
3. The third board **flips** every lamp whose number is a multiple of `c`.

Write the function `lampsOn(n, a, b, c)` (in Python and C: `lamps_on`) that returns this number.
