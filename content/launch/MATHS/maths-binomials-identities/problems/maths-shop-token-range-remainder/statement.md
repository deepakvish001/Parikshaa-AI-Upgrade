A festival shop has `n` different sweets. A gift box is any choice of sweets, and the number of boxes with exactly `k` sweets is `C(n, k)`, the number of ways to choose `k` things out of `n`. The shop packs tokens in bundles of `p`, a small **prime**, so it only cares about remainders after dividing by `p`.

You get `q` questions `(n, A, B)`. **For each, find `C(n, A) + C(n, A+1) + ... + C(n, B)` modulo `p`.** The same `p` is used for all questions.

Write the function `rangeChoices(p, queries)` (in Python and C: `range_choices`) that returns the answers in order.
