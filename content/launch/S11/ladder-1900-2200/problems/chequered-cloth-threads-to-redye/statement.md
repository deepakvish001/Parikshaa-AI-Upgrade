A chequered cloth has `n` warp threads (lengthwise) and `m` weft threads (crosswise), each red or white. Demands about its squares arrive one by one. **After each demand, find the smallest number of threads that must be dyed again to meet all accepted demands. For a rejected demand, give `-1` instead.**

- Square `(r, c)` is where warp thread `r` crosses weft thread `c`.
- Dyeing a thread again swaps its colour.
- A square changes its look when **exactly one** of its two threads is dyed again. It keeps its look when both or neither are dyed.
- A demand `(r, c, f)` says: square `(r, c)` must change (`f = 1`) or must keep its look (`f = 0`).
- A demand that cannot be met together with all the demands accepted before it is **rejected**, and it is forgotten.

Write the function `redye(n, m, demands)` that returns one number for each demand.
