On sports day, the red house has `n` players and the blue house has `m` players. Each player has a score. The red list is short and never changes. Blue scores grow during the day.

The teacher makes `q` calls of two kinds:

- `1 i v`: the score of blue player `i` grows by `v`.
- `2 t`: count the pairs of one red and one blue player whose scores add up to exactly `t`.

**Answer every call of kind 2.** Players with equal scores are still different players.

Write the function `pairCounts(red, blue, calls)` (in Python: `pair_counts`; in C: see the starter) that returns the answers in order.
