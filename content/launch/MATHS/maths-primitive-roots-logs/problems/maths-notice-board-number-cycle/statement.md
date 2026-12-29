A board shows `1 mod m` on day `0`. Every next morning the number `x` is replaced by `(a · x) mod m`, the remainder of `a · x` on division by `m`. Soon it starts to repeat.

**For each case find `s`, the first day whose number appears again later, and `p`, the smallest number of days after which it appears again.** `a` and `m` may share a factor, so day `0` need not ever come back.

Write the function `noticeCycle(a, m)` (in Python and C: `notice_cycle`) that returns `s` and `p`.
