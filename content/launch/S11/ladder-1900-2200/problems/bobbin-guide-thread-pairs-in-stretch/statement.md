On the creel stand of a power-loom in Malegaon, `n` bobbins stand in one row. Bobbin `i` has height `h[i]`.

A straight guide thread can be tied between the tops of bobbins `i` and `j` (`i < j`) only if **every bobbin standing between them is strictly shorter than both** of them. Two neighbouring bobbins can always be tied.

The weaver asks `q` questions. Each one gives `l` and `r`. **Count the pairs `(i, j)` with `l ≤ i < j ≤ r` that can be tied.**

Write the function `guidePairs(n, h, queries)` (in Python and C: `guide_pairs`) that returns the answers in the order of the questions.
