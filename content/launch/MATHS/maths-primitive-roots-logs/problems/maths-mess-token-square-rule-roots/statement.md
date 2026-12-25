The mess has tokens numbered `0` to `p - 1`, where `p` is a prime. A token `x` gets a free sweet when `a·x² + b·x + c` leaves remainder `0` on division by `p`.

**For each case find all token numbers that get a sweet.** The numbers `a`, `b`, `c` can be `0`.

Write the function `freeTokens(a, b, c, p)` (in Python and C: `free_tokens`). It returns `-1` alone when `a`, `b` and `c` are all `0` (every token wins). Otherwise it returns how many tokens win, followed by those tokens in increasing order.
