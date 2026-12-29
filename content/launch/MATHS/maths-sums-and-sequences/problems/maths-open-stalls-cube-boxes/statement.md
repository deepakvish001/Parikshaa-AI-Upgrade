**Find the total number of sweets in the open stalls numbered `l` to `r`, both included.**

Stalls are numbered `1, 2, 3, ...`. Stall `k` holds `k*k*k` pieces, and every stall whose number is a multiple of `d` is closed.

A useful fact: `1*1*1 + 2*2*2 + ... + x*x*x = (x(x+1)/2)^2`.

Write the function `openSweets(l, r, d)` (in Python and C: `open_sweets`). There are `t` independent questions.
