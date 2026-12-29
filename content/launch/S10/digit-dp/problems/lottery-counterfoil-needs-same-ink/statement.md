Count the numbers `x` from `1` to `n` for which `x` and `k * x` use the same amount of ink.

- A lottery ticket shows `x`, and its counterfoil shows `k * x`.
- Printing digit `d` uses `w[d]` drops of ink.
- The ink of a number is the sum over all its digits. Numbers have no leading zeros.

**Count the tickets whose two parts use exactly the same number of drops.**

Write the function `countSameInk(n, k, w)` (in Python and C: `count_same_ink`) that returns this count.
