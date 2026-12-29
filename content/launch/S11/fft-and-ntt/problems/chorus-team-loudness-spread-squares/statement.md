`n` singers have loudness `a[i]`. A chorus of exactly `k` singers is picked. Its **spread** is the loudness of its loudest singer minus that of its softest.

**For every `k = 1, 2, ..., n`, add up the square of the spread over all choices of `k` singers.** Singers are different people even if their loudness is the same. Give each total modulo `998244353`.

Write the function `spreadTotals(a)` (in Python and C: `spread_totals`) that returns these `n` totals.
