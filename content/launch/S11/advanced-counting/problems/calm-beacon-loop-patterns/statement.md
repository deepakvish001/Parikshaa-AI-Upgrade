A **loop** has `n` symbols, each a dot or a dash. The loop has no start: two loops are the same pattern if one can be turned into the other.

A loop is accepted only if both rules hold:

- it has **as many dots as dashes**;
- it is **calm**: in any stretch of neighbouring symbols, also one that runs past the end back to the beginning, the number of dots and the number of dashes differ by at most `h`.

**Count the different accepted patterns, modulo `1000000007`.** Reading a loop backwards, or swapping dots with dashes, gives a different pattern unless turning alone can produce it.

Write the function `countPatterns(n, h)` (in Python and C: `count_patterns`) that returns the count.
