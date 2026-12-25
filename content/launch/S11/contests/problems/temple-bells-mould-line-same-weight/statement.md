A bell foundry keeps a family tree of its moulds. Mould `1` is the oldest. Every other mould `i` was copied from one older mould `p[i]`, so the moulds form a tree. The bell that hangs for mould `i` weighs `w[i]` units.

A temple orders a **line** of bells: all the bells on the tree path from mould `u` to mould `v`, both ends included. Before they are hung, every bell of the line must have the same weight `T`, where `T` is a whole number you choose. Adding one unit of metal to a bell costs `a` coins. Filing one unit off a bell costs `b` coins.

**For every order, find the smallest total cost.** Orders are only price questions: no bell really changes, so every order starts from the weights `w`.

Write the function `recastCost(w, parent, orders)` (in Python and C: `recast_cost`) that returns one cost for every order `(u, v, a, b)`.
