An archive is a tree of `n` sections: section `1` is the root, and section `i > 1` sits inside section `parent[i]`. Each section has one file with call number `num[i]`, and all call numbers are different. **For every section, find `d` and `k`.**

- Look at all files in the section and in all sections below it.
- `d` is the smallest difference between the call numbers of two of these files.
- `k` is the number of pairs of files whose difference is exactly `d`. A pair is two different files, in either order.
- A section with only one file in it and below it has no pair: its answer is `0 0`.

Write the function `closestPairs(n, parent, num)` (in Python and C: `closest_pairs`) that returns `d` and `k` for sections `1, 2, ..., n`.
