Moulds form a tree: mould `1` is the oldest, and every other mould `i` was copied from an older mould `p[i]`. The bell of mould `i` weighs `w[i]` units.

An order is a **line** of bells: all the bells on the tree path from mould `u` to mould `v`, both ends included. Every bell of the line must get the same weight `T`, a whole number you choose. Adding one unit to a bell costs `a` coins; filing one unit off costs `b` coins.

**For every order, find the smallest total cost.** Orders are only price questions: no bell really changes, so every order starts from the weights `w`.

Write the function `recastCost(w, parent, orders)` (in Python and C: `recast_cost`) that returns one cost for every order `(u, v, a, b)`.
