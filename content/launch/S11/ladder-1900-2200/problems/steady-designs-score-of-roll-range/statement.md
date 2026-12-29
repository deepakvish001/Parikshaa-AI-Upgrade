`c[1], ..., c[n]` are the design numbers of `n` cloth rolls, in order. For each of `q` questions `(l, r)`, **find the steadiness score of rolls `l` to `r`**.

The **steadiness score** of a part is the largest number `s` such that **at least `s` different designs appear at least `s` times each** in that part.

For example, if the designs in a part appear 5, 3, 2 and 1 times, the score is 2.

Write the function `steadyScores(n, c, queries)` (in Python and C: `steady_scores`) that returns the scores in the order of the questions.
