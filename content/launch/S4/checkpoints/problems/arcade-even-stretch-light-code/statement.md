An arcade machine has a panel of lamps, all off at the start of a game. Round `i` has a number `a[i]`: every lamp whose bit is `1` in `a[i]` flips. So a block of rounds flips the panel by the XOR of its numbers.

A **lucky block** is a block of rounds one after another, with an **even number** of rounds, whose XOR is exactly the secret code `k`.

**Count the lucky blocks.** Two blocks are different when they start or end at a different round.

Write the function `countEvenMatches(k, a)` (in Python and C: `count_even_matches`) that returns the count.
