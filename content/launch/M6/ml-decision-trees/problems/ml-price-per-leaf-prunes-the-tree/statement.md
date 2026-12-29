For a grown tree, find the prices $\alpha$ at which the best pruned tree changes, and its leaf count.

Node $v$ has cost $R(v)$: its squared error if the tree ended there. A node's cost is at least the sum of its two children's costs. **Pruning** at a node removes everything under it. With a price $\alpha \ge 0$ per leaf the bill is

$$B_\alpha = \sum_{v \in \text{leaves}} R(v) + \alpha \cdot (\text{number of leaves})$$

Keep the pruned tree with the smallest bill; on a tie the one with the **fewest leaves**. As $\alpha$ grows from 0, this tree changes only at a few prices.

**Write `prune_by_price(left, right, cost, asked)`.** Node 0 is the root; a leaf has `left = right = -1`; other nodes may be numbered in any order. `cost` holds whole numbers, `asked` prices. **Return three things:**

- `prices`: first `0`, then every price above 0 at which the kept tree changes, rising;
- `leaves`: for each, the number of leaves of the kept tree **at** that price;
- `answers`: for each price in `asked`, the leaf count of the kept tree there.

At a price of change the bills are equal, so the smaller tree is already kept there. Several branches may go at the same price: that is one entry. Do not change the inputs.
