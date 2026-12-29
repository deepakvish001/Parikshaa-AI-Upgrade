**Add up the joy over every possible way of sharing `n` identical laddoos among `k` cousins, modulo `1000000007`.**

- All laddoos are given out. A cousin may get none.
- The first `m` cousins are favourites. The **joy** of one way is the **product** of the numbers of laddoos the `m` favourites get. When `m = 0` the joy is 1.
- Two ways differ if some cousin gets a different number.

You get `t` independent questions. Write the function `totalJoy(n, k, m)` (in Python and C: `total_joy`) that answers one.
