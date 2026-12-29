**Find the largest total money a shop can earn from its screen.** It may accept no request.

- There are `n` requests. Request `i` wants the screen from minute `l[i]` up to minute `r[i]` and pays `p[i]` rupees.
- The screen shows one ad at a time.
- After an ad ends, `g` minutes are needed to load the next one. So an accepted ad may start only at minute `r + g` or later, where `r` is the end of the accepted ad before it.
- The shop accepts **at most `k` requests**.

Write the function `bestPay(g, k, l, r, p)` (in Python and C: `best_pay`) that returns it.
