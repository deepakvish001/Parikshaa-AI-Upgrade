At a Dussehra fair the stalls are numbered `1, 2, 3, ...`. Stall `k` has a cube-shaped box of sweets with side `k`, so it holds `k*k*k` pieces. Today every stall whose number is a multiple of `d` is closed.

**Find the total number of sweets in the open stalls with numbers from `l` to `r`, both included.**

A useful fact: `1*1*1 + 2*2*2 + ... + x*x*x = (x(x+1)/2)^2`.

Write the function `openSweets(l, r, d)` (in Python and C: `open_sweets`). There are `t` independent questions.
