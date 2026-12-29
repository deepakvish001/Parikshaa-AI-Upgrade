`n` diyas stand on a circle, numbered 1 to `n` clockwise, and diya `i` has brightness `b[i]`. After diya `n` comes diya 1 again. The **arc** from diya `s` is `k` diyas in a row clockwise: `s, s + 1, ..., s + k - 1`, going round past `n`.

**For every start `s` from 1 to `n`, print the brightness of the brightest diya in its arc.**

Write the function `arcMax(b, k)` (in Python and C: `arc_max`). It returns a list of `n` values: entry `s` (0-based) is the brightest value in the arc that starts at diya `s + 1`.
