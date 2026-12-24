You pack food for a trek. The bag holds at most `W` grams. There are `n` kinds of tins. Kind `i` has `c[i]` tins in stock, each of weight `w[i]` and food value `p[i]`.

Tins of one kind travel in their own pouch. **If you take at least one tin of kind `i`, its pouch adds `q[i]` grams, once.** A pouch has no food value.

**Find the largest total food value that fits in the bag.**

Write the function `bestFood(W, w, p, c, q)` (in Python and C: `best_food`).
