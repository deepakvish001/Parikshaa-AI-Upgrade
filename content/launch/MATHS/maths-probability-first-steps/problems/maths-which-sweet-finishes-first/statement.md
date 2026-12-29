A tray has `a` kaju, `b` barfi and `c` peda pieces. Pieces are taken one by one, each picked at random from those still on the tray, and not put back, until the tray is empty. A sweet is **finished** when its last piece is taken.

**For each test case, find the probability that kaju finishes first, that barfi finishes first, and that peda finishes first.**

Print each modulo `M = 998244353`: a fraction `p/q` is `p · q⁻¹ mod M`, where `q⁻¹` is the number with `q · q⁻¹ mod M = 1`. Every denominator here is below `M`.

Write the function `firstToFinish(a, b, c)` (in Python and C: `first_to_finish`) that returns the three values.
