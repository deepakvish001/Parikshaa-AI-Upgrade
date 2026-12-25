Raju the potter has `n` lumps of clay, numbered `1` to `n`. Each has a fixed positive integer weight that he does not know. His old scale is wrong for small loads, so he always weighs **two different lumps together**.

You get `q` events in order:

- `+ a b s`: lumps `a` and `b` together weigh `s`. Every reading is true.
- `? a b`: what do lumps `a` and `b` weigh together?

**For each question, print the joint weight if the readings before it already fix it, else `-1`.** "Fix" means that every set of weights that agrees with those readings gives the same sum. Do not use the fact that weights are positive or integers to rule anything out: any real numbers that match the readings count.

Write the function `pairWeights(n, events)` (in Python and C: `pair_weights`) that returns the answers to the questions.
