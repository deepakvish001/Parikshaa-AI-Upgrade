Find the smallest weight that cannot be measured on a two-pan balance with the given iron weights.

You have `n` iron weights, and weight `i` is `w[i]` hundred grams. Goods go on the left pan. Each iron weight can go on the **right** pan, on the **left** pan beside the goods, or stay in the box.

You can weigh goods of `g` hundred grams if the pans can be made to balance: `g` plus the left weights equals the right weights.

**Return the smallest whole number `g ≥ 1` that cannot be weighed.**

Write the function `firstMissing(n, w)` (in Python and C: `first_missing`) that returns it.
