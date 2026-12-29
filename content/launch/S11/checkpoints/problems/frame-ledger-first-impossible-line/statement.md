Find the first ledger line at which the lines so far can no longer all be true.

- There are `n` hives. Each holds an unknown whole number of honey frames, 0 or more.
- A ledger has `m` lines. A line `u v t` says the frames of hive `u` and of hive `v` add up to exactly `t`. If `u = v`, the same hive is counted twice, so **twice** the frames of hive `u` equal `t`.

Find the first line `i` such that no possible numbers of frames satisfy all of the lines `1` to `i` together.

Write the function `firstBadLine(n, m, lines)` (in Python and C: `first_bad_line`). **Return that line number, or 0 if all `m` lines can be true together.**
