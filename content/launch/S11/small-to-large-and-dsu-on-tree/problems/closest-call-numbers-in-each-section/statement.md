A city archive keeps its collection in a tree of `n` sections. Section `1` is the root, and section `i > 1` sits inside section `parent[i]`. Each section has one file of its own, with call number `num[i]`. All call numbers are different.

Files with close call numbers are easy to mix up. For a section, look at all files in it and in all sections below it. Let `d` be the smallest difference between the call numbers of two of these files, and let `k` be the number of pairs of files whose difference is exactly `d`. A pair is two different files, and their order does not matter.

**For every section, find `d` and `k`.** A section with only one file in it and below it has no pair: its answer is `0 0`.

Write the function `closestPairs(n, parent, num)` (in Python and C: `closest_pairs`) that returns `d` and `k` for sections `1, 2, ..., n`.
