A register in the State Archive is a list of numbers, one per line. Edition `0` is empty. Editions are never changed. New ones are made from old ones by `q` orders:

- `1 v x`: copy edition `v` and write the number `x` as a new last line. Save it as a new edition.
- `2 v s`: copy edition `v` and strike out its last `s` lines. Save it as a new edition. `s` is at most the number of lines of `v`.
- `3 v i j k`: look at lines `i` to `j` of edition `v` and report the **k-th smallest** number among them. No edition is made.

The new editions are numbered `1, 2, 3, ...` in the order they are made. Equal numbers are counted as often as they appear.

**Answer every order of kind 3.**

Write the function `registerKth(q, t, v, x, y, z)` (in Python and C: `register_kth`) that returns the answers in order. Order number `o` has kind `t[o]`, edition `v[o]`, and then `x[o]`, `y[o]`, `z[o]` as in its line. Missing numbers are `0`.
