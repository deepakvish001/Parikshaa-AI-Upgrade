A very long hostel corridor has lamps numbered `1` to `n`. All of them are **off**. There are three old switch boards, and the warden uses each of them once, in this order:

1. The first board **flips** every lamp whose number is a multiple of `a` (off becomes on, on becomes off).
2. The second board **turns off** every lamp whose number is a multiple of `b`. It never turns a lamp on.
3. The third board **flips** every lamp whose number is a multiple of `c`.

**For each question, find how many lamps are on at the end.**

Write the function `lampsOn(n, a, b, c)` (in Python and C: `lamps_on`) that returns this number.
