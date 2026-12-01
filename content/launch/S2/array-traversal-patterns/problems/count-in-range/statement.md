Farida runs a kirana shop in Indore. Every money movement goes into her ledger as one entry, in rupees: money that comes in is a positive number, money that goes out is a **negative** number. Today her accountant asks about one band of entries.

**How many entries are from `L` to `R` rupees, both ends included?**

Write the function `countInRange(a, lo, hi)`. It gets the array `a` of entries and the two ends `lo` and `hi`, and returns how many entries `x` satisfy `lo ≤ x ≤ hi`. The program around it reads the input, calls your function with `L` and `R`, and prints the answer.

An entry equal to `L` or equal to `R` is inside the range. `L` is never bigger than `R`, but the two can be equal. If no entry is in the range, the answer is 0.
