Over all `k^n` strings of length `n`, add up the square of the number of times the word `p` appears.

Each letter is one of the first `k` small letters. The word `p` has length `m`. If `p` appears at `x` places in a string (places **may share letters**), that string wins `x²` rupees. A string without `p` wins nothing.

**Return the total prize over all `k^n` strings, modulo `1000000007`.**

Write the function `totalPrize(n, k, p)` (in Python and C: `total_prize`).
