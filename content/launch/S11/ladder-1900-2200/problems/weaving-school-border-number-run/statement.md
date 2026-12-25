A weavers' cooperative has `n` weavers. Weaver `1` is the founder. Every other weaver `i` learnt from one teacher `parent[i]`, with `parent[i] < i`. The **school** of weaver `v` is `v` and everyone who learnt from `v`, directly or through others.

Each weaver keeps one sari. Its border design has a number `design[i]` from the catalogue. Two weavers may have the same number.

A school can show a **run** `x, x+1, ..., y` if every number of the run is on at least one sari of the school.

**For every weaver `v`, find the length of the longest run that the school of `v` can show.**

Write the function `longestRuns(n, parent, design)` (in Python and C: `longest_runs`) that returns the `n` answers for weavers `1` to `n`.
