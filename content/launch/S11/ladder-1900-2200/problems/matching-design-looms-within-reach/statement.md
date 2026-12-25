A power-loom unit in Surat has `n` looms in one row, at places `1` to `n`. Loom `i` is weaving design number `c[i]`. All looms have the same reach `d`: two looms are **close** if their places differ by at most `d`.

The fitter asks `q` questions. Each question names two different designs `a` and `b`.

**For each question, count the close pairs made of one loom weaving `a` and one loom weaving `b`.** A loom may be part of many pairs. A design may have no loom at all.

Write the function `closePairs(n, d, c, queries)` (in Python and C: `close_pairs`) that returns the answers in the order of the questions.
