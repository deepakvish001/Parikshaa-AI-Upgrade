`n` poles stand in a straight line, and pole `i` has height `h[i]`. A wire can be pulled from pole `l` to a later pole `r`. **Count the pairs `l < r` that can carry a wire.**

The wire holds when `h[l] + h[r]` is **at least the height of the tallest pole among `l, l+1, ..., r`**. Otherwise it does not hold.

Write the function `wirePairs(h)` (in Python and C: `wire_pairs`) that returns the count.
