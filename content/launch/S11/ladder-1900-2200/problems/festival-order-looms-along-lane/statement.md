`n` houses form a tree, each with one loom; the loom in house `i` can weave a sari of at most `reach[i]` metres. For each question `(u, v, c)`, **find the largest size `h` of an order that can be filled** using only the looms on the path from `u` to `v`, both ends included. The size may be `0`.

- House `1` is the root, and every other house `i` hangs below a house `parent[i] < i`.
- An order of **size** `h` with step `c` needs `h` different looms, and each must weave one sari of exactly `c × h` metres.

Write the function `biggestOrder(n, parent, reach, questions)` (in Python and C: `biggest_order`) that returns one size for each question.
