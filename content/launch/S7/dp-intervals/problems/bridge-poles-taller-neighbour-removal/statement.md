Remove all the middle poles of a row, one at a time, at the smallest total cost.

`n` poles stand in one row, and pole `i` has height `h[i]`. The first and the last pole are **permanent**. All the poles between them must be pulled out.

- When you pull a pole of height `h[p]`, look at the two poles **standing next to it at that moment**, of heights `h[L]` on the left and `h[R]` on the right.
- The cost of this pull is `h[p] × max(h[L], h[R])`.
- After a pole is gone, the poles on its two sides become neighbours.

**Return the smallest total cost of pulling out all the middle poles.** You may choose the order.

Write the function `removalCost(h)` (in Python and C: `removal_cost`) that returns it.
