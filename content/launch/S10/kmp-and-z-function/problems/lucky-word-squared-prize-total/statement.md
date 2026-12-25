A lottery machine prints a ticket of `n` letters. Each letter is one of the first `k` small letters, so there are `k^n` possible tickets.

There is a lucky word `p` of length `m`. If `p` appears at `x` places in a ticket (places **may share letters**), that ticket wins `x²` rupees. A ticket without `p` wins nothing.

**The organiser wants to keep money for every possible ticket once. Find the total prize over all `k^n` tickets, modulo `1000000007`.**

Write the function `totalPrize(n, k, p)` (in Python and C: `total_prize`) that returns this value.
