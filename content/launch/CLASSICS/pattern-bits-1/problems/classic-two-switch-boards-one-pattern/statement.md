The hostel corridor has a row of lamps. Each lamp has one switch on board A and one switch on board B. A lamp glows if **at least one** of its two switches is on.

The number `a` describes board A: bit `k` of `a` is `1` when switch `k` of board A is on. The number `b` describes board B in the same way. The warden wants the lamps to show the number `c`: lamp `k` must glow exactly when bit `k` of `c` is `1`. In other words, `a OR b` must become equal to `c`.

In one move you toggle one switch on one board (on to off, or off to on).

**Find the fewest moves needed.** You get `t` separate cases.

Write the function `minFlips(a, b, c)` (in Python and C: `min_flips`) that returns the number of moves for one case.
