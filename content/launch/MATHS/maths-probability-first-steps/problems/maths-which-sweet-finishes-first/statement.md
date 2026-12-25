At a Diwali counter there is a tray with `a` kaju pieces, `b` barfi pieces and `c` peda pieces. Children come one by one. Each child gets one piece picked at random from the pieces still on the tray (every remaining piece is equally likely), and it is not put back. This goes on until the tray is empty.

A sweet is **finished** when its last piece is taken.

**For each test case, find the probability that kaju finishes first, that barfi finishes first, and that peda finishes first.**

Print each probability modulo `M = 998244353`: a fraction `p/q` is printed as `p · q⁻¹ mod M`, where `q⁻¹` is the number with `q · q⁻¹ mod M = 1`. Every denominator here is below `M`, so it exists.

Write the function `firstToFinish(a, b, c)` (in Python and C: `first_to_finish`) that returns the three values.
