A typist's little son is hitting a keyboard with `k` keys, the letters `a`, `b`, ... (the first `k` letters). Every hit is independent. Letter number `j` comes with probability `c[j] / C`, where `C` is the sum of all the weights `c`.

The typist waits for a slogan `w` to appear as `len(w)` hits in a row. The child has already typed a text `t`, one letter after another.

**For every `i` from 0 to the length of `t`, find the expected number of further hits, after the first `i` letters of `t`, until `w` has appeared for the first time.** If `w` has already appeared inside those `i` letters, that number is `0`.

The answer is a fraction `P/Q`. Print `P · Q⁻¹ mod 1000000007`.

Write the function `moreKeys(weights, w, t)` (in Python and C: `more_keys`) that returns the `len(t) + 1` numbers.
