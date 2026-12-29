Count the ordered ways to cover `n` cm with pieces of length 1 cm and 2 cm.

A dupatta edge is exactly `n` cm long. You have many lace pieces of length 1 cm and many of length 2 cm. You stitch them one after another from left to right, with no gap and no cutting.

Two ways are different if the order of piece lengths, read from left to right, is different.

**Return the number of ways, modulo `1000000007`,** because the count can be huge.

Write the function `laceWays(n)` (in Python and C: `lace_ways`) that returns this count.
