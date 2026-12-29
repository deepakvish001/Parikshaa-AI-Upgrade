Plan the order of guesses to find numbers in a sorted row with the fewest total looks and at most `h` looks each.

`n` spools stand in a row, numbered `1` to `n` from left to right. The number is hidden under each spool. Number `i` is asked for `freq[i]` times.

To find number `x`, you lift any spool. If it is not `x`, you learn whether `x` is to its left or right, and lift another spool on that side. Each lift is one **look**, and the lift that finds `x` counts too.

You fix the plan once: which spool first, and which next after each result. **No number may need more than `h` looks.**

**Return the smallest total number of looks over all requests. If no plan keeps the limit, the answer is `-1`.**

Write the function `fewestLooks(freq, h)` (in Python and C: `fewest_looks`) that returns it.
