A mall shop rents its big screen for ads. It got `n` requests. Request `i` wants the screen from minute `l[i]` up to minute `r[i]` and pays `p[i]` rupees.

The screen shows one ad at a time. After an ad ends, the shop needs `g` minutes to load the next one. So an accepted ad may start only at minute `r + g` or later, where `r` is the end of the accepted ad before it.

The shop also has a rule: it accepts **at most `k` requests**.

**Find the largest total money the shop can earn.** It may accept no request.

Write the function `bestPay(g, k, l, r, p)` (in Python and C: `best_pay`) that returns it.
