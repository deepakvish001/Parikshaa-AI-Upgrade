A basketball team played `n` matches. `score[i]` is its score in match `i`, in the order they were played. The coach wants the number of **drop pairs**: a pair of matches where the **earlier** match has a score exactly `k` higher than the **later** match. In other words, count the pairs `i < j` with `score[i] - score[j] = k`. The two matches need not be next to each other.

**Print the number of drop pairs.**

Write the function `countDrops(n, k, score)` (in Python and C: `count_drops`) that returns it.
