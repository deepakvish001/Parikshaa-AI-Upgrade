In each of `n` seconds one flash is recorded; the flash in second `i` has strength `a[i]`, a positive integer.

Seconds `i < j` are an **echo pair** if the time between them equals the product of their strengths: `j - i = a[i] × a[j]`.

**Count the echo pairs.**

Write the function `echoPairs(n, a)` (in Python and C: `echo_pairs`) that returns the count.
