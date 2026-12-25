A library prints a code on every new shelf. All codes lie from `0` to `m - 1`. Shelf 1 gets `a` and shelf 2 gets `b`. Every later shelf gets the remainder of `p · x + q · y` when divided by `m`, where `x` is the code of the shelf just before it and `y` is the code of the shelf before that.

Some codes at the start may never appear again, and after that the codes can repeat for ever.

**Answer `t` questions: what is the code of shelf number `n`?**

Write the function `shelfCodes(m, p, q, a, b, wanted)` (in Python and C: `shelf_codes`) that returns the codes for the shelf numbers in `wanted`, in the same order.
