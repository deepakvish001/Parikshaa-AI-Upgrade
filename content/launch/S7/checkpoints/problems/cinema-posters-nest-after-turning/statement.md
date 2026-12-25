An old cinema has `n` rectangular posters. Poster `i` has sides `a[i]` and `b[i]`. The owner wants to lay a **chain** of posters on the floor, each one on top of the last, so that every upper poster stays **strictly inside** the one below.

You may turn any poster by 90 degrees, so its sides can be swapped. Poster P fits strictly inside poster Q if, after turning as needed, both sides of P are **strictly smaller** than the matching sides of Q. A poster is never laid at a slant.

**Find the largest number of posters in one chain.** You may choose any posters, in any order.

Write the function `longestNest(a, b)` (in Python and C: `longest_nest`) that returns this number.
