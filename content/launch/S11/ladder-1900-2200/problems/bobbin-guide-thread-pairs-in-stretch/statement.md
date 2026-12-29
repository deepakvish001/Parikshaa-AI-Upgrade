`n` bobbins stand in one row, and bobbin `i` has height `h[i]`. For each of `q` questions `(l, r)`, **count the pairs `(i, j)` with `l ≤ i < j ≤ r` that can be tied** by a straight guide thread.

A thread can be tied between the tops of bobbins `i` and `j` (`i < j`) only if **every bobbin standing between them is strictly shorter than both** of them. Two neighbouring bobbins can always be tied.

Write the function `guidePairs(n, h, queries)` (in Python and C: `guide_pairs`) that returns the answers in the order of the questions.
