A camera trap watches a water hole. For `n` days it records one visit a day: on day `i` the elephant with number `a[i]` came to drink. No other elephant came that day.

The ranger worries about elephants that go away for a while. For a span of days from `l` to `r`, an elephant is **gone and back** if all three are true:

- it came on at least one day before `l`,
- it did **not** come on any day from `l` to `r`,
- it came on at least one day after `r`.

**For each of the `q` questions `l r`, count the elephants that are gone and back.**

Write the function `goneAndBack(n, a, q, l, r)` (in Python and C: `gone_and_back`) that returns the answers in the order of the questions.
