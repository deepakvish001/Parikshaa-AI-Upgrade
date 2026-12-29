**Find the code of day `d` in a linear recurrence where some days are overwritten.** Every day has a code from `0` to `998244352`. The codes of the first `k` days are given.

After day `k`, if `a[n]` is the code of day `n`:

`a[n] = (c1 · a[n-1] + c2 · a[n-2] + ... + ck · a[n-k]) mod 998244353`.

On `m` given days a correction happens: on such a day `t` the rule is not used, and the code is **set to exactly** `v`. All later days use this corrected code; earlier days stay as they were.

If day `d` is itself a corrected day, its code is the set value.

Write `vatOnDay(rule, first, visits, d)` (in Python and C: `vat_on_day`) that returns the code of day `d`.
