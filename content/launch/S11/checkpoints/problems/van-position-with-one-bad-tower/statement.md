Count the crossings where a van can be, knowing at most one tower report is false.

- The city is a grid of crossings, and the van is on one crossing `(X, Y)` with whole-number coordinates.
- Tower `i` at `(x, y)` reports that `|X − x| + |Y − y| ≤ r`.
- **At most one tower report is false**, so a possible crossing satisfies at least `n − 1` of the `n` reports.

Write the function `countSpots(towers)` (in Python and C: `count_spots`). **Return the number of such crossings.**
