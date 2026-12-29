For each vendor, find the best total fee if that one vendor does not come.

`n` vendors want a place along a road that is `W` metres long. The stall of vendor `i` needs `width[i]` metres and pays `fee[i]` rupees. You may accept any set of vendors whose stalls fit on the road together.

**For every vendor `i`, find the largest total fee you can collect if vendor `i` does not come.** Each of these `n` questions is separate: only that one vendor is missing.

Write the function `bestWithout(n, W, width, fee)` (in Python and C: `best_without`) that returns the `n` answers.
