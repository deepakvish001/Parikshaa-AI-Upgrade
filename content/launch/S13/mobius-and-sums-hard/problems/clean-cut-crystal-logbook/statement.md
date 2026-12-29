**Find how many different logs are possible, modulo `1000000007`.** You start with a crystal of `n` grams.

- A setting `i` is a whole number at least `2`. It is **clean** if no square number larger than `1` divides it: `2`, `3`, `6`, `10` are clean; `4`, `12`, `18` are not.
- From a crystal of `m` grams you may use any clean `i ≤ m`. It is cut into `i` equal pieces of `⌊m / i⌋` grams; the rest is dust. You keep one piece and may cut it again.
- You may stop at any time, even before the first cut.

A **log** is the list of settings used, in order. The empty log counts, and logs differ if the lists differ.

Write `countLogs(n)` (in Python and C: `count_logs`) that returns this number.
