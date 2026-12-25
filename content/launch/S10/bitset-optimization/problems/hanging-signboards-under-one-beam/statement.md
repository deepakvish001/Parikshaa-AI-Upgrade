A shop front has one strong beam and `n` signboards. Board `i` has weight `w[i]` and a fixed hanging place: either the beam (`p[i] = 0`) or the hook under board `p[i]`. So board `i` can be up only if board `p[i]` is up too. Any number of boards may hang from the same place.

The beam can carry at most `c` in total.

**Choose a set of boards that can all be up together, so that their total weight is as large as possible but not more than `c`. Find that total.**

Write the function `heaviestLoad(c, p, w)` (in Python and C: `heaviest_load`) that returns it.
