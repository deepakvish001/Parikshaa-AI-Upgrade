A press prints lottery tickets numbered `1` to `n`. Each ticket has two parts. The main part shows the number `x`. The counterfoil shows the number `k * x`.

Printing one digit `d` uses `w[d]` drops of ink. The ink of a part is the sum over all its digits. Numbers are printed without leading zeros.

**Count the tickets whose two parts use exactly the same number of drops.**

Write the function `countSameInk(n, k, w)` (in Python and C: `count_same_ink`) that returns this count.
