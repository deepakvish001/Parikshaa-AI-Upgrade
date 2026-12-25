Chemist Farhan has a machine that makes pieces of a master strand `s`. A **piece** is any run of one or more consecutive beads of `s`. He can order as many pieces as he likes, also the same one many times. A piece has no direction: he may turn it round, so that it reads backwards.

He wants to build parts of a design strand `t` by gluing pieces end to end. The **cost** of a part is the smallest number of pieces that gives exactly this part. If a part cannot be built at all, it has no cost.

**Count the pairs `(l, r)` with `1 ≤ l ≤ r ≤ m` for which the part `t[l..r]` has cost exactly `k`.** Here `m` is the length of `t`.

Write the function `exactPieces(s, t, k)` (in Python and C: `exact_pieces`) that returns this count.
