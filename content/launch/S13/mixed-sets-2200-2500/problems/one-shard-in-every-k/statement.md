**Over every part of a row, count the common patterns, and return the sum of all these counts.** There are `n` shards in a row, and shard `i` has pattern `a_i`.

A **part** is some shards side by side, at least one. A pattern is **common** in a part if at least one in every `k` shards of the part has it: if the part has `L` shards and `c` have the pattern, then `c · k ≥ L`. A part can have several common patterns.

Write `commonKinds(n, k, a)` (in Python and C: `common_kinds`) that returns this sum.
