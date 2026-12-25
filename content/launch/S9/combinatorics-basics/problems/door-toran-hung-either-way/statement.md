A florist strings a toran of `n` flowers for the door. There are `k` kinds of flowers, written as the first `k` small letters. The order slip is a string `s`: a letter fixes the flower at that place, and `?` allows any of the `k` kinds.

A toran can be hung from either end. So a string and its **reverse are the same toran**.

A toran is allowed if **at least one** of its two ways of hanging matches the slip. **Count the different allowed torans**, modulo `1000000007`.

Write the function `countTorans(k, s)` (in Python and C: `count_torans`) that returns this count.
