Build a cluster-based similarity index (IVF) with add, remove, search and recall.

**Write the class `Shelves`.** All distances are **squared**:

$$D(a, b) = \sum_{j=1}^{d} (a_j - b_j)^2$$

- `Shelves(centres)`: `centres` `(c, d)`; shelf `i` has row `i` as centre. All shelves are empty.
- `add(number, vector)`: put the saree on the shelf with the nearest centre (tie: smallest shelf). If `number` already exists, the new vector replaces the old, even if on another shelf.
- `remove(number)`: take it away; if absent, do nothing.
- `search(question, k, probe)`: open the `probe` shelves with the nearest centres (tie: smaller first); an empty shelf counts as opened. Return the numbers of the `k` nearest sarees on opened shelves, and the distance count: `c` for centres plus one per saree on opened shelves.
- `recall(question, k, probe)`: with $E$ the `k` nearest sarees of the whole shop and $S$ the result of `search`, return

$$\text{recall} = \frac{|E \cap S|}{|E|}$$

Sarees are ordered by distance, tie: smaller number first. With fewer than `k` sarees, take all, in $E$ and $S$. For an empty shop, recall is 1. Do not change the inputs.
