Count the animal weights that a two-pan balance can measure with `n` iron blocks.

- Block `i` weighs `w[i]` grams. The animal sits on the left pan.
- In one weighing, **each block goes on the left pan, on the right pan, or stays off**.
- The scale balances when both pans weigh the same.
- A weight of `x` grams **can be weighed** if some placement balances the scale.

**Return the number of whole gram weights `x ≥ 1` that can be weighed.**

Write the function `countWeighable(w)` (in Python and C: `count_weighable`) that returns this count.
