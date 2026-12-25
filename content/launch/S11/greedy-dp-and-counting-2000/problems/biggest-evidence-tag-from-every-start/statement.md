An evidence room has a row of `n` cards, each with one digit. The row is the string `s`. A tag number is made by choosing **exactly `k`** cards and reading them **from left to right**. A tag may begin with `0`.

The clerk asks the same question for every starting card `i` with at least `k` cards from `i` to the end: what is the **largest** tag that uses only cards at positions `i, i+1, ..., n`?

**Add up these largest tags, read as ordinary numbers, over all such `i`.** Print the sum modulo `1000000007`.

Write the function `sumBestTags(s, k)` (in Python and C: `sum_best_tags`).
