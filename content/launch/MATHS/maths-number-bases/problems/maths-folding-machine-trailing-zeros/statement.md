A library's folding machine starts with one sheet. It works in `n` stages, and stage `i` multiplies the number of sheets by `a[i]`. So at the end there are `a[1] × a[2] × ... × a[n]` sheets. The counter of the machine writes this number in base `b`: each place is worth `b` times the place on its right.

**How many zeros are there at the end of the number on the counter?**

Write the function `endingZeros(a, b)` (in Python and C: `ending_zeros`) that returns this count.
