A tea garden has a sorting machine with `n` settings, numbered `1` to `n`. In each setting its lamp is either on or off. The machine takes leaves of `m` types. When a leaf of type `j` goes in while the machine is in setting `s`, the machine moves to the setting `go[s][j]`, which can be `s` itself.

You get two copies of the machine, one in setting `a` and the other in setting `b`. You feed the same row of leaves to both and look at the two lamps only once, after the last leaf. The row **tells `a` and `b` apart** if one lamp is on and the other is off. A row may be empty: then you look at the lamps at once.

For a pair of different settings, its **cost** is the length of the shortest row that tells them apart. Some pairs cannot be told apart by any row.

**Over all pairs `a < b`, find the sum of the costs of the pairs that can be told apart, and the number of pairs that cannot.**

Write the function `tellApart(n, m, lamp, go)` (in Python and C: `tell_apart`) that returns these two numbers.
