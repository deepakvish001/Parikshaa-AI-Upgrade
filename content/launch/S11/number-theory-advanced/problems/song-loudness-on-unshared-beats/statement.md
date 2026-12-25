A radio station records one very long song with `n` beats, numbered `1` to `n`. The tabla player has a rule with a number `m`: on beat `i` he **rests** if `i` and `m` have a common divisor larger than 1. On every other beat he plays, with loudness `i` to the power `k`.

**Find the total loudness of all the beats he plays.** The total can be huge, so give its remainder after dividing by `998244353`.

Write the function `totalLoudness(n, m, k)` (in Python and C: `total_loudness`) that returns this remainder.
