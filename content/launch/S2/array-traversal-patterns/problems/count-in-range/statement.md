**Count the entries from `L` to `R` rupees, both ends included.**

The entries are a ledger: money in is positive, money out is **negative**.

Write the function `countInRange(a, lo, hi)`. It gets the array `a` and the ends `lo` and `hi`, and returns how many entries `x` satisfy `lo ≤ x ≤ hi`. The surrounding program calls your function with `L` and `R` and prints the answer.

An entry equal to `L` or `R` is inside. `L` is never bigger than `R`, but they can be equal. If no entry is in the range, the answer is 0.
