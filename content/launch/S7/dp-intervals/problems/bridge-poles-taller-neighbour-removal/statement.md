A new bridge stands on `n` poles in one row. Pole `i` has height `h[i]`. The first and the last pole are **permanent**. All the poles between them are temporary and must be pulled out, **one at a time**.

When a pole is pulled out, the crane leans on the two poles that are **standing next to it at that moment**, one on its left and one on its right. Say the pole pulled out has height `h[p]`, and the two neighbours have heights `h[L]` and `h[R]`. The cost of this pull is `h[p] × max(h[L], h[R])`.

After a pole is gone, the poles on its two sides become neighbours.

**Find the smallest total cost of pulling out all the temporary poles.** You may choose the order.

Write the function `removalCost(h)` (in Python and C: `removal_cost`) that returns it.
