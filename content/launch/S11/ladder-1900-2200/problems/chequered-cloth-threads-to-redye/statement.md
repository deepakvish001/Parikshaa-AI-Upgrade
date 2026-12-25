Salma weaves a chequered cloth with `n` warp threads (lengthwise) and `m` weft threads (crosswise). Every thread is red or white. Square `(r, c)` is where warp thread `r` crosses weft thread `c`.

She may dye some threads again. Dyeing a thread again swaps its colour. A square changes its look when **exactly one** of its two threads is dyed again. It keeps its look when both or neither are dyed.

The buyer sends demands one by one. A demand `(r, c, f)` says: square `(r, c)` must change (`f = 1`) or must keep its look (`f = 0`).

A demand that cannot be met together with all the demands accepted before it is **rejected**, and it is forgotten.

**After each demand, find the smallest number of threads Salma must dye again to meet all accepted demands. For a rejected demand, give `-1` instead.**

Write the function `redye(n, m, demands)` that returns one number for each demand.
