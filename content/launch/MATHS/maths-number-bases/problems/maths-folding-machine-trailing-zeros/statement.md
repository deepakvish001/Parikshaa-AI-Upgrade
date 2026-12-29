A machine starts with one sheet and works in `n` stages; stage `i` multiplies the number of sheets by `a[i]`, so at the end there are `a[1] × a[2] × ... × a[n]` sheets. The counter writes this number in base `b`: each place is worth `b` times the place on its right.

**How many zeros are there at the end of the number on the counter?**

Write the function `endingZeros(a, b)` (in Python and C: `ending_zeros`) that returns this count.
