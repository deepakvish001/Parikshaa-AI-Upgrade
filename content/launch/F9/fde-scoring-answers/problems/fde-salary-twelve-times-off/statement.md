Sort the numbers that an AI reader took from resumes into missing, right, wrong unit, too high and too low.

At a recruitment desk, 35 or 36 months of experience are all the same. But one salary was twelve times too high: a monthly amount read as a yearly one.

**Write `number_report(rules, rows)`.** Every row is a dict with `field`, `key` (the true number) and `read` (the reader's number, or `None`). `rules` gives for every field a dict with `abs` and `pct`.

A number `r` is **close** to `k` when it is at most `abs` away from `k`, **or** at most `pct` percent of `k` away. Exactly at the limit is still close. The percent is always of `k`, the second number.

Give every row the first of these that is true:

1. `missing`: `read` is `None`.
2. `right`: `read` is close to `key`.
3. `unit`: `read * 12` is close to `key`, or `read` is close to `key * 12`.
4. `high`: `read` is greater than `key`.
5. `low`: all others.

**Return a dict** from every field in `rules` to a dict with the five counts. All five names are always there, also with a count of `0`.
