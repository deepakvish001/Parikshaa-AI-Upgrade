An architect has a row of `n` numbered tiles, lying in order `1, 2, ..., n`. For a feature wall she wants the order to look mixed, in a controlled way.

She may pick some **pairs of places** and exchange the two tiles of each pair. No place may be in two pairs. Tiles outside the pairs stay where they are. She may pick no pair at all.

A **wrong pair** is any two tiles, not only neighbours, where the tile on the left has the larger number. She wants **exactly `K`** wrong pairs.

**Print the final row with exactly `K` wrong pairs, or say that it cannot be done.** Any valid row is accepted.

Write the function `pairSwaps(n, K)` (in Python and C: `pair_swaps`) that returns the tile numbers from left to right, or an empty list (in C: `NULL`) if it cannot be done.
