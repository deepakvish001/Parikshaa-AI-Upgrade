A beekeeper has `n` hives. Every hive holds a whole number of honey frames: 0 or more. He does not know these numbers.

His helper has filled a ledger with `m` lines. A line `u v t` says: "the frames of hive `u` and the frames of hive `v` add up to exactly `t`". If `u = v`, the helper counted the same hive twice, so **twice** the frames of hive `u` equal `t`.

The helper may have made mistakes. **Find the first line `i` such that no possible numbers of frames satisfy all of the lines `1` to `i` together.** If all `m` lines can be true together, the answer is 0.

Write the function `firstBadLine(n, m, lines)` (in Python and C: `first_bad_line`) that returns it.
