The houses of a weaving village are joined by lanes so that there is exactly one way between any two houses. House `1` is the main house, and every other house `i` hangs below a house `parent[i] < i`. Every house has one loom. The loom in house `i` can weave a sari of at most `reach[i]` metres.

A festival order of **size** `h` with step `c` needs `h` different looms, and each of them must weave one sari of exactly `c × h` metres. Bigger orders therefore need longer saris.

For each question `(u, v, c)`, only the looms of the houses on the way from `u` to `v` may be used, both ends included.

**Find the largest size `h` of an order that can be filled.** The size may be `0`.

Write the function `biggestOrder(n, parent, reach, questions)` (in Python and C: `biggest_order`) that returns one size for each question.
