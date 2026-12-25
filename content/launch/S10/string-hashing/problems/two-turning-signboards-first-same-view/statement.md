Outside a newspaper office two round signboards turn. The first has a ring of `n` letters, the second a ring of `m` letters. Each shows a window of `w` letters. At second `0` the windows start at the first letter of each ring. Every second both rings move on by one letter, so at second `t` the first window reads `a` from position `t mod n` (counted from 0), going round the ring, and the second reads `b` from position `t mod m`.

**Find the first second `t ≥ 0` at which the two windows read the same text**, or `-1` if that never happens.

Write the function `firstMatch(a, b, w)` (in Python and C: `first_match`) that returns it.
