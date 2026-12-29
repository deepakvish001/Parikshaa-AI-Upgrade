**Answer every call of kind 2: count the pairs of one red and one blue score that add up to exactly `t`, while blue scores keep growing.** There are `n` red scores (a short list that never changes) and `m` blue scores. There are `q` calls:

- `1 i v`: the score of blue player `i` grows by `v`.
- `2 t`: count the pairs of one red and one blue player whose scores add up to exactly `t`.

Players with equal scores are still different players.

Write the function `pairCounts(red, blue, calls)` (in Python: `pair_counts`; in C: see the starter) that returns the answers in order.
