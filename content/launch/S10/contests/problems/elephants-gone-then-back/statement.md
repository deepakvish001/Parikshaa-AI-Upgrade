For each span of days, count the elephants that were seen before it and after it but not inside it.

For `n` days there is one visit a day: on day `i` only the elephant with number `a[i]` came to drink.

For a span from `l` to `r`, an elephant is **gone and back** if all three are true:

- it came on at least one day before `l`,
- it did **not** come on any day from `l` to `r`,
- it came on at least one day after `r`.

**For each of the `q` questions `l r`, count the elephants that are gone and back.**

Write the function `goneAndBack(n, a, q, l, r)` (in Python and C: `gone_and_back`) that returns the answers in the order of the questions.
