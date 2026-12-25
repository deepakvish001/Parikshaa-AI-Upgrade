A school notice board shows one number. On day `0` it shows `1 mod m`. Every next morning the peon replaces the number `x` by `(a · x) mod m`, the remainder of `a · x` on division by `m`.

Soon the board starts to repeat. **For each case find `s`, the first day whose number appears again later, and `p`, the smallest number of days after which it appears again.**

Note that `a` and `m` may share a factor, so day `0` need not ever come back.

Write the function `noticeCycle(a, m)` (in Python and C: `notice_cycle`) that returns `s` and `p`.
