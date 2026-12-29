Find the largest price you can be sure to get, after at most one exchange of two dock boards.

- A boat starts at point `1` of a delta. The channels form a tree: point `i` (`i ≥ 2`) is entered from `parent[i]`, with `parent[i] < i`.
- A point with no channel going further is a **dock**, with a board giving its price.
- Every other point is a fork where someone picks the next channel: `S` means **you** (you want a high price), `H` means the harbour master (he wants it low). `who[i]` is `S`, `H`, or `M` for a dock.
- **Before the boat starts** you may exchange the boards of two docks, **at most once**. The master sees the boards after that.
- Both know the whole delta and always choose best.

Write the function `bestPrice(n, parent, who, price)` (in Python and C: `best_price`). The arrays are used from index `1`. **Return that price.**
