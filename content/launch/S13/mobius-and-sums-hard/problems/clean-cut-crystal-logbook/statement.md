A chemist has one crystal of `n` grams and a cutting machine. The machine has a setting `i`, a whole number that is at least `2`. A setting is **clean** if no square number larger than `1` divides it. So `2`, `3`, `6` and `10` are clean, but `4`, `12` and `18` are not.

If her crystal weighs `m` grams, she can use any clean setting `i ≤ m`. The machine cuts the crystal into `i` equal pieces of `⌊m / i⌋` grams each, and the rest turns to dust. She keeps one piece and throws away the others. Then she may cut that piece again in the same way.

She can stop at any time, even before the first cut. Her **log** is the list of settings she used, in order. The empty log also counts, and two logs are different if the lists are different.

**Find how many different logs are possible, modulo `1000000007`.**

Write the function `countLogs(n)` (in Python and C: `count_logs`) that returns this number.
