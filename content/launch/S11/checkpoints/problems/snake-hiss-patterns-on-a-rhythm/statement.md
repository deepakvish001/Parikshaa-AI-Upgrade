For each given `k`, count the different patterns in a string `s` that keep rhythm `k`.

- `s` is a string of lowercase letters.
- A **pattern** is a non-empty string that appears in `s` as a contiguous part **at least twice** (the places may overlap).
- It **keeps rhythm `k`** if the distance between the starting positions of **any two** of its appearances is divisible by `k`.
- Patterns are different if their strings differ; how often one appears does not change the count.

Write the function `rhythmCounts(s, ks)` (in Python and C: `rhythm_counts`). **Return one count for each `k`.**
