A costume room has sizes `1` to `n`. There are `p_s` actors of size `s` and `c_s` costumes of size `s`. An actor of size `s` can wear size `s` or size `s + 1` (the sleeves are folded). One costume dresses one actor.

Then `q` changes happen. A change `s x y` sets `p_s = x` and `c_s = y`. Changes stay.

**After each change, find the smallest number of actors who are left without a costume.**

Write the function `leftUndressed(n, p, c, changes)` (in Python and C: `left_undressed`) that returns one number per change.
