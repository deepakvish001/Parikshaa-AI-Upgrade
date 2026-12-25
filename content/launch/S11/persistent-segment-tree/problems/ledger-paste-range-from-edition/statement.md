A tax ledger in the State Archive has `n` pages. Page `i` shows an amount `a[i]`. This is edition `0`. No edition is ever changed; the clerks only make new ones. You get `q` orders of three kinds:

- `1 v x w`: copy edition `v`, write amount `w` on page `x`, and save it as a new edition.
- `2 v u l r`: copy edition `v`, then replace pages `l` to `r` with pages `l` to `r` **of edition `u`**, and save it as a new edition.
- `3 v l r`: report the total of pages `l` to `r` in edition `v`. No new edition is made.

The new editions get the numbers `1, 2, 3, ...` in the order they are made. `v` and `u` are always editions that already exist.

**Answer every order of kind 3.**

Write the function `ledgerSums(n, a, q, t, v, x, y, z)` (in Python and C: `ledger_sums`) that returns the totals in order. For order `i`, `t[i]` is the kind, `v[i]` is `v`, and `x[i]`, `y[i]`, `z[i]` are the other numbers in the order of the line (`z[i]` is `0` when the line has only two).
