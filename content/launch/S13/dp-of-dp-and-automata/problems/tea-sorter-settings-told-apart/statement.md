**Over all pairs `a < b` of settings, find the sum of the costs of the pairs that can be told apart, and the number of pairs that cannot.**

- A machine has `n` settings, numbered `1` to `n`. In each setting its lamp is on or off.
- It takes leaves of `m` types. A leaf of type `j` in setting `s` moves the machine to setting `go[s][j]`, which can be `s` itself.
- Take two copies, one in setting `a` and one in setting `b`. Feed the same row of leaves to both and look at the two lamps only once, after the last leaf.
- The row **tells `a` and `b` apart** if one lamp is on and the other is off. A row may be empty: then you look at the lamps at once.
- The **cost** of a pair is the length of the shortest row that tells them apart. Some pairs cannot be told apart by any row.

Write the function `tellApart(n, m, lamp, go)` (in Python and C: `tell_apart`) that returns these two numbers.
