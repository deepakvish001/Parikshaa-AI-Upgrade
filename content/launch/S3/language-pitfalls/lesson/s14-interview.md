Interviewers like these traps because they test care, not memory. You write a binary search, and they ask what happens when `l` and `r` are near 2^31. You write `a % m` in a hash function, and they ask about negative keys. Name the trap and the fix in 1 sentence each.

In contests, suspect a trap when the right idea fails on a late test. Read the constraints again. Values up to 10^9: check every product and sum. Negative values: check every `%`. An empty list possible: check every `size() - 1`.
