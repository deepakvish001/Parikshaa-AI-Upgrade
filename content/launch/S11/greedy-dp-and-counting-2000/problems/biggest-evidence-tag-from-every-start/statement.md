The string `s` is a row of `n` digit cards. A tag number is made by choosing **exactly `k`** cards and reading them **from left to right**. A tag may begin with `0`.

For every starting card `i` with at least `k` cards from `i` to the end, take the **largest** tag that uses only positions `i, i+1, ..., n`.

**Add up these largest tags, read as ordinary numbers, over all such `i`.** Print the sum modulo `1000000007`.

Write the function `sumBestTags(s, k)` (in Python and C: `sum_best_tags`).
