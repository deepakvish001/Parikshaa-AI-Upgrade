A workshop makes robot legs from `n` metal rods. Rod `i` is `a_i` millimetres long. All rods must be turned into pieces of one common length `L`, a positive whole number that you choose.

For each rod:
- if its length is not a multiple of `L`, you first weld extra metal to its end until it is. Each welded millimetre costs `1` rupee;
- then you cut it into pieces of length `L`. Each **piece** you get costs `c` rupees for finishing.

**Find the smallest total cost, and the smallest `L` that gives it.**

Write the function `bestLength(a, c)` (in Python and C: `best_length`) that returns the cost and `L`.
