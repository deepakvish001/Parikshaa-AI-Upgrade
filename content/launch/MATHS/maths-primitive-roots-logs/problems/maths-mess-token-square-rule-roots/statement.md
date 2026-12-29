**For each case find all numbers `x` from `0` to `p - 1` for which `a·x² + b·x + c` leaves remainder `0` on division by the prime `p`.** The numbers `a`, `b`, `c` can be `0`. (Those tokens get a free sweet.)

Write the function `freeTokens(a, b, c, p)` (in Python and C: `free_tokens`). It returns `-1` alone when `a`, `b` and `c` are all `0` (every token wins). Otherwise it returns how many tokens win, followed by those tokens in increasing order.
