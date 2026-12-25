A mine lift needs a counterweight of **exactly** `target` kilograms. Not one kilogram less, not one more. It is put together from stones that lie at the edge of the mine.

There are `n` kinds of stones. One stone of kind `i` weighs `weight[i]` kilograms and has the strength `strength[i]`. There are `stock[i]` stones of this kind, and they cannot be cut. The strength of a counterweight is the sum of the strengths of its stones.

The lift goes very deep, so `target` can be a huge number. A single stone is light: it weighs at most `100` kilograms.

**Find the largest strength of a counterweight that weighs exactly `target`.** If no choice of stones has this exact weight, the answer is `-1`.

Write the function `bestCounterweight(target, weight, strength, stock)` (in Python and C: `best_counterweight`) that returns the answer.
