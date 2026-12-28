A yield tree has grown too large. Every node $v$ knows its cost $R(v)$: the squared error on its farms if the tree ended there. A question never makes things worse: the cost of a node is at least the sum of its two children's costs.

**Pruning** at a node removes everything under it and makes it a leaf. You may prune at any nodes, or none. To keep the tree small, each leaf now has a price $\alpha \ge 0$. The bill of a pruned tree is

$$B_\alpha = \sum_{v \in \text{leaves}} R(v) + \alpha \cdot (\text{number of leaves})$$

For each price the shop keeps the tree with the smallest bill, and if several have it, the one with the **fewest leaves**. As $\alpha$ grows from 0, this tree changes only at a few prices.

**Write `prune_by_price(left, right, cost, asked)`.** Node 0 is the root; a leaf has `left = right = -1`; other nodes may be numbered in any order. `cost` holds whole numbers and `asked` is an array of prices. Return three things:

- `prices`: first `0`, then every price above 0 at which the kept tree changes, rising;
- `leaves`: for each of them, the number of leaves of the kept tree **at** that price;
- `answers`: for each price in `asked`, the number of leaves of the kept tree at that price.

At a price of change the bills are equal, so the smaller tree is already the kept one there. Several branches may go at the same price: that is one entry. Do not change the inputs.
