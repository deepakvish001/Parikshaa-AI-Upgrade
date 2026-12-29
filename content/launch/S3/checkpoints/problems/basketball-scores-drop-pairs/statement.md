Count the pairs of matches where the **earlier** match scored exactly `k` more than the **later** match.

- `n`: the number of matches.
- `score[i]`: the team's score in match `i`, in the order they were played.

A **drop pair** is a pair `i < j` with `score[i] - score[j] = k`. The two matches need not be next to each other.

**Print the number of drop pairs.**

Write the function `countDrops(n, k, score)` (in Python and C: `count_drops`) that returns it.
