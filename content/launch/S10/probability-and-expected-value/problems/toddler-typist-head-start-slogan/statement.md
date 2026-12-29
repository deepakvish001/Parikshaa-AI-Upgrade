For every prefix of the typed text `t`, find the expected number of further random hits until the word `w` appears.

A keyboard has `k` keys, the first `k` letters `a`, `b`, ... Every hit is independent. Letter number `j` comes with probability `c[j] / C`, where `C` is the sum of all the weights `c`.

We wait for `w` to appear as `len(w)` hits in a row.

**For every `i` from 0 to the length of `t`, give the expected number of further hits after the first `i` letters of `t`, until `w` first appears.** If `w` already appeared inside those `i` letters, it is `0`.

Each answer is a fraction `P/Q`. Print `P · Q⁻¹ mod 1000000007`.

Write the function `moreKeys(weights, w, t)` (in Python and C: `more_keys`) that returns the `len(t) + 1` numbers.
