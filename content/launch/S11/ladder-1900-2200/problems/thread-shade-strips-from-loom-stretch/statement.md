`n` looms stand in one row, and the cloth of loom `i` has a set of thread colours, written as the bits of a number `a[i]`: bit `b` is on when colour `b` is used. For each of `q` questions `(l, r)`, **count the different shades that can be cut using strips that lie fully inside looms `l` to `r`.**

- A **sample strip** is cut across one or more looms standing next to each other.
- The **shade** of a strip is the set of all colours found on any of its looms, which is the bitwise OR of their `a[i]`.
- A shade that many strips give is counted once.

Write the function `shadeCounts(n, a, queries)` (in Python and C: `shade_counts`) that returns the counts in the order of the questions.
