`n` students stand in one line at the mess. The `i`-th of them from the front lives in hostel `h[i]` and has roll number `r[i]`. All roll numbers are different.

The mess has one odd custom. Two neighbours in the line may **swap places only if they live in different hostels**. Students of the same hostel never go past each other. You may make any number of such swaps.

The mess secretary wants to read the roll numbers from the front and get **the smallest line**: the first roll number as small as possible, then the second as small as possible, and so on.

**Find that line.** Write the function `bestLine(n, h, r)` (in Python and C: `best_line`) that returns the roll numbers from front to back.
