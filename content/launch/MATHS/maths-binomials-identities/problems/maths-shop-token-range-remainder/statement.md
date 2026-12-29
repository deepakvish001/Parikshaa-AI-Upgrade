**For each question `(n, A, B)`, find `C(n, A) + C(n, A+1) + ... + C(n, B)` modulo `p`.** `p` is a small **prime**, the same for all questions.

`C(n, k)` is the number of ways to choose `k` things out of `n` (here: gift boxes with exactly `k` of `n` different sweets).

There are `q` questions. Write the function `rangeChoices(p, queries)` (in Python and C: `range_choices`) that returns the answers in order.
