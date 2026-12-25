A power-loom factory in Ichalkaranji writes down the design number of every cloth roll, in the order the rolls come off the looms: `c[1], ..., c[n]`.

The owner judges a part of this register by its **steadiness score**: the largest number `s` such that **at least `s` different designs appear at least `s` times each** in that part.

For example, if the designs in a part appear 5, 3, 2 and 1 times, the score is 2.

The owner asks `q` questions, each with `l` and `r`. **For each question, find the steadiness score of rolls `l` to `r`.**

Write the function `steadyScores(n, c, queries)` (in Python and C: `steady_scores`) that returns the scores in the order of the questions.
