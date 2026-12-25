A dye lab keeps one vat of indigo. Every day the vat has a **strength code**, a number from `0` to `998244352`. The codes of the first `k` days are given.

After day `k`, the code of a day follows from the `k` days before it. If `a[n]` is the code of day `n`, then

`a[n] = (c1 · a[n-1] + c2 · a[n-2] + ... + ck · a[n-k]) mod 998244353`.

On `m` days a chemist corrects the vat. On such a day `t` the rule is not used: the code of day `t` is **set to exactly** `v`. All later days use this corrected code in the rule, and the other days before it stay as they were.

**Find the code of day `d`.** If day `d` is itself a corrected day, its code is the value that was set.

Write the function `vatOnDay(rule, first, visits, d)` (in Python and C: `vat_on_day`) that returns the code of day `d`.
