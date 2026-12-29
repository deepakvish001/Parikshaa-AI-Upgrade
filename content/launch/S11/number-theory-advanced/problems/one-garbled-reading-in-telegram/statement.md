At hour `x` a signal has strength `f(x)`, where `f` is an unknown polynomial of degree **at most `d`**. All values are remainders after dividing by `p = 998244353`. You get `d + 3` readings, for the hours `1, 2, ..., d + 3`, and **at most one** of them may have been changed into a different number.

**Find whether a reading was changed. If so, give its hour and its true value.**

Write the function `findGarbled(d, y)` (in Python and C: `find_garbled`), where `y` holds the received readings. It returns the hour and the true value, or `0` and `0` if nothing was changed.
