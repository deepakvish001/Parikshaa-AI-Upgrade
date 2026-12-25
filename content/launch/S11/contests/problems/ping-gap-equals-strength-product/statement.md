A telescope watches a tumbling satellite and records one flash in every second, for `n` seconds. The flash in second `i` has strength `a[i]`, a positive integer.

The team calls the seconds `i < j` an **echo pair** if the time between them equals the product of their strengths: `j - i = a[i] × a[j]`.

**Count the echo pairs.**

Write the function `echoPairs(n, a)` (in Python and C: `echo_pairs`) that returns the count.
