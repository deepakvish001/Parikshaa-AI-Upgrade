A radio station notes the strength of its signal once every hour and sends the readings to the head office by telegram. The strength follows a rule: at hour `x` it is `f(x)`, where `f` is a polynomial of degree **at most `d`**. All values are remainders after dividing by `p = 998244353`.

The telegram carries `d + 3` readings, for the hours `1, 2, ..., d + 3`. On the way, **at most one** reading may have been changed into a different number. Nobody knows the polynomial.

**Find whether a reading was changed. If so, give its hour and its true value.**

Write the function `findGarbled(d, y)` (in Python and C: `find_garbled`), where `y` holds the received readings. It returns the hour and the true value, or `0` and `0` if nothing was changed.
