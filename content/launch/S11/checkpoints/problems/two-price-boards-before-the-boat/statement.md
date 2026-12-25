A fish shipping boat starts at point `1` of a river delta. The channels form a tree: point `i` (`i ≥ 2`) is entered from point `parent[i]`, and `parent[i] < i`. A point with no channel going further is a **dock**. Each dock has a board with the price it pays for the catch.

Every other point is a fork, and one person there picks the next channel:

- `S`: **you**, the sender, pick it. You want a high price.
- `H`: the harbour master picks it. He wants you to get a low price.

`who[i]` is `S` or `H` for a fork and `M` for a dock.

**Before the boat starts**, you may exchange the boards of two docks, **at most once**. The harbour master sees the boards after that. Both of you know the whole delta and always choose in the best way.

**Find the largest price you can be sure to get.**

Write the function `bestPrice(n, parent, who, price)` (in Python and C: `best_price`) that returns this price. The arrays are used from index `1`.
