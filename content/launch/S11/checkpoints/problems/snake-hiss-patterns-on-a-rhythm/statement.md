A recorder in the reptile house wrote the night as one string `s` of lowercase letters, one letter for each second.

A **pattern** is a non-empty string that appears in `s` as a contiguous part **at least twice** (the two places may overlap). A pattern **keeps rhythm `k`** if the distance between the starting positions of **any two** of its appearances is divisible by `k`.

**For each given `k`, count the different patterns that keep rhythm `k`.** Two patterns are different if their strings differ; how often a pattern appears does not change the count.

Write the function `rhythmCounts(s, ks)` (in Python and C: `rhythm_counts`) that returns one count for each `k`.
