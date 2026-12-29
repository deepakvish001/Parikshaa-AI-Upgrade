**Find the fewest bit toggles in `a` or `b` needed so that `a OR b` becomes equal to `c`.** One move toggles one bit of one of the two numbers (on to off, or off to on). You get `t` separate cases.

Think of a row of lamps with one switch on board A and one on board B each: bit `k` of `a` or `b` is `1` when switch `k` is on, and lamp `k` must glow exactly when bit `k` of `c` is `1`.

Write the function `minFlips(a, b, c)` (in Python and C: `min_flips`) that returns the number of moves for one case.
