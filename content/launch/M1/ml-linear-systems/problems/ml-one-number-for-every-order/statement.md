A carpenter's workshop makes `n` items and has `n` ways of working. In one hour, way $j$ makes $A_{ij}$ pieces of item $i$. A negative number means that it uses up pieces of that item. One hour of way $j$ costs $c_j$ rupees.

An order asks for $b_i$ pieces of each item $i$. The hours $x_j$ must give exactly the order, and the cost follows from the hours:

$$\sum_{j=0}^{n-1} A_{ij} \cdot x_j = b_i \qquad \text{cost} = \sum_{j=0}^{n-1} c_j \cdot x_j$$

The hours are only a plan on paper, so they may be fractions or negative. `A` always has exactly one plan for each order.

A program for this is ready, but the workshop sends it back with a note:

- "Even for two items the cost is a little wrong. For a hundred items it is wrong by many rupees."
- "Three orders come back at once. For 30000 orders and 150 items we wait far too long, though `A` and `c` are the same for all of them."

**Repair `order_costs(A, c, items, counts)`.** `A` is an `n × n` float array and `c` has length `n`. `items` and `counts` are `k × m` integer arrays, one row for each order: order `r` asks for `counts[r, s]` pieces of item `items[r, s]`, for every `s`. The same item may stand twice in one order; then its pieces add up. Return a 1-D array with the `k` costs, without rounding. Do not change the inputs.

Everything in NumPy is allowed, `np.linalg` too. What counts is that the costs are right and that heavy work is not done again for each order.

The program around your function reads the cases and prints the results.
