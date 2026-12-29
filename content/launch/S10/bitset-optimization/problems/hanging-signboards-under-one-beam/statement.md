Choose boards that can hang together so that their total weight is as large as possible but at most `c`.

- There are `n` boards. Board `i` weighs `w[i]` and hangs from the beam (`p[i] = 0`) or under board `p[i]`.
- So board `i` can be up only if board `p[i]` is up too. Any number of boards may hang from one place.
- The beam carries at most `c` in total.

**Find the largest total weight not more than `c`.**

Write the function `heaviestLoad(c, p, w)` (in Python and C: `heaviest_load`) that returns it.
