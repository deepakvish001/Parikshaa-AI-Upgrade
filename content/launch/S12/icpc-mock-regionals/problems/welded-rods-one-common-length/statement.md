**Choose one common length `L`, a positive whole number. Find the smallest total cost, and the smallest `L` that gives it.**

There are `n` metal rods, and rod `i` is `a_i` millimetres long. For each rod:

- if its length is not a multiple of `L`, you first weld extra metal to its end until it is. Each welded millimetre costs `1` rupee;
- then you cut it into pieces of length `L`. Each **piece** you get costs `c` rupees for finishing.

Write the function `bestLength(a, c)` (in Python and C: `best_length`) that returns the cost and `L`.
