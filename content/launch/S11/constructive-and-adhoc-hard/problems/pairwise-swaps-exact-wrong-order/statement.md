Swap disjoint pairs of places in the row `1, 2, ..., n` so that it has exactly `K` wrong pairs, or say that it cannot be done.

- Pick some **pairs of places** and exchange the two tiles of each pair. No place may be in two pairs; you may pick none.
- Other tiles stay where they are.
- A **wrong pair** is any two tiles, not only neighbours, where the left one has the larger number.

Any valid row is accepted.

Write the function `pairSwaps(n, K)` (in Python and C: `pair_swaps`). **Return the tile numbers from left to right, or an empty list (in C: `NULL`) if it cannot be done.**
