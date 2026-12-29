Codes lie from `0` to `m - 1`. Shelf 1 gets `a` and shelf 2 gets `b`. Every later shelf gets the remainder of `p · x + q · y` divided by `m`, where `x` is the code of the shelf just before it and `y` the code of the one before that.

**Answer `t` questions: what is the code of shelf number `n`?** Some codes at the start may never appear again, and after that the codes can repeat for ever.

Write the function `shelfCodes(m, p, q, a, b, wanted)` (in Python and C: `shelf_codes`) that returns the codes for the shelf numbers in `wanted`, in the same order.
