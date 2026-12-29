Repair `order_costs(A, c, items, counts)` so that the costs are accurate and heavy work is not repeated for each order.

There are `n` items and `n` ways of working. One hour of way $j$ makes $A_{ij}$ pieces of item $i$ (negative means it uses them up) and costs $c_j$ rupees. An order asks for $b_i$ pieces of each item, and the hours $x_j$ must give exactly that:

$$\sum_{j=0}^{n-1} A_{ij} \cdot x_j = b_i \qquad \text{cost} = \sum_{j=0}^{n-1} c_j \cdot x_j$$

Hours may be fractions or negative. `A` always gives exactly one plan per order.

The ready program has two complaints: the cost is a little wrong even for two items and wrong by many rupees for a hundred; and three orders come back at once, but 30000 orders with 150 items take far too long, though `A` and `c` are the same for all.

**Repair `order_costs(A, c, items, counts)`.** `A` is an `n × n` float array and `c` has length `n`. `items` and `counts` are `k × m` integer arrays, one row per order: order `r` asks for `counts[r, s]` pieces of item `items[r, s]`, for every `s`. An item may appear twice in one order; its pieces add up.

**Return a 1-D array with the `k` costs, without rounding.** Do not change the inputs. All of NumPy is allowed, `np.linalg` too.

The surrounding program reads the cases and prints the results.
