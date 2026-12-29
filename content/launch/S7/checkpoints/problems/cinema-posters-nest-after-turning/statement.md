Find the largest number of posters that can be stacked so that each one is strictly inside the one below.

- There are `n` rectangular posters. Poster `i` has sides `a[i]` and `b[i]`.
- Any poster may be turned by 90 degrees, swapping its sides.
- P fits strictly inside Q if, after turning as needed, both sides of P are **strictly smaller** than the matching sides of Q.
- No poster is laid at a slant. You may choose any posters, in any order.

**Return the largest number of posters in one chain.**

Write the function `longestNest(a, b)` (in Python and C: `longest_nest`) that returns this number.
