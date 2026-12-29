**Count the lucky blocks.** Write the function `countEvenMatches(k, a)` (in Python and C: `count_even_matches`) that returns the count.

A panel of lamps is off at the start. Round `i` has a number `a[i]`: every lamp whose bit is `1` in `a[i]` flips. So a block of rounds flips the panel by the XOR of its numbers.

A **lucky block** is a block of consecutive rounds with an **even number** of rounds whose XOR is exactly the secret code `k`. Two blocks are different when they start or end at a different round.
