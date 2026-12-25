A radio beacon sends a **loop** of `n` symbols all night. Each symbol is a dot or a dash. The loop has no start: two loops are the same pattern if one can be turned into the other.

The station accepts a loop only if both rules hold:

- it has **as many dots as dashes**;
- it is **calm**: take any stretch of neighbouring symbols, also one that runs past the end back to the beginning. The number of dots and the number of dashes in it differ by at most `h`.

**Count the different patterns that the station accepts, modulo `1000000007`.** Reading a loop backwards, or swapping dots with dashes, gives a different pattern unless turning alone can produce it.

Write the function `countPatterns(n, h)` (in Python and C: `count_patterns`) that returns the count.
