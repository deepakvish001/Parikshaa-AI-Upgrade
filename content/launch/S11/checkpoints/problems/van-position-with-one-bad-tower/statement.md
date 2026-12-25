A treasury van has stopped answering. The city is a grid of crossings, and the van stands on one crossing `(X, Y)` with whole-number coordinates.

Tower `i` stands at `(x, y)` and reports: "the van is at most `r` road steps from me", which means `|X − x| + |Y − y| ≤ r`.

The control room knows that **at most one tower report is false**.

**Count the crossings where the van can be**, that is, crossings that satisfy at least `n − 1` of the `n` reports.

Write the function `countSpots(towers)` (in Python and C: `count_spots`) that returns this count.
