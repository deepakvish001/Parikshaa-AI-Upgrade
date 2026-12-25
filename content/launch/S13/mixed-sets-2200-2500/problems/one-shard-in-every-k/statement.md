In a long trench in the desert lie `n` pottery shards in one row. Shard `i` has a pattern, given as the number `a_i`.

An explorer looks at a **part** of the row: some shards that lie side by side, at least one. A pattern is **common** in a part if at least one in every `k` shards of the part has it. In other words, if the part has `L` shards and `c` of them have the pattern, then `c · k ≥ L`. One part can have several common patterns.

For every part, the explorer writes down the number of its common patterns. **Find the sum of all the numbers she writes.**

Write the function `commonKinds(n, k, a)` (in Python and C: `common_kinds`) that returns this sum.
