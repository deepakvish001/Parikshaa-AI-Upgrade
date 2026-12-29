A recruitment desk finds sales people. From each resume the reader takes numbers: the salary, the experience in months, the notice period in days. Ritu at the desk says: "For experience, 35 months or 36 is all the same to me. But one salary was twelve times too high: the resume gave it for a month, and the reader wrote it as if for a year. Please do not put these two into one pot."

**Write `number_report(rules, rows)`.** Every row is a dict with `field`, `key` (the true number) and `read` (the reader's number, or `None`). `rules` gives for every field a dict with `abs` and `pct`.

A number `r` is **close** to a number `k` when it is at most `abs` away from `k`, **or** at most `pct` percent of `k` away. Exactly at the limit is still close. The percent is always taken of `k`, the second number.

Give every row the first of these that is true:

1. `missing`: `read` is `None`.
2. `right`: `read` is close to `key`.
3. `unit`: `read * 12` is close to `key`, or `read` is close to `key * 12`. Months and years were mixed up.
4. `high`: `read` is greater than `key`.
5. `low`: all others.

Return a dict that gives for every field in `rules` a dict with the five counts. All five names are always there, also with a count of `0`.
