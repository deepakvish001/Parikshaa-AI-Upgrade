**Find the smallest possible expected (average) number of minutes until a take succeeds**, counting all the failed takes.

- There are `n` marks and `m` paths, each from a mark to a mark with a **larger** number. A take begins at mark `1` and succeeds on reaching mark `n`.
- Going on from mark `v` takes `t[v]` minutes, and you end up at one of the marks that have a path from `v`, each with the same chance.
- At any mark you may instead say **cut** after seeing where you are: walking back takes `r` minutes, and a new take begins at mark `1`.
- A mark other than `n` with no path out of it is spoiled; there you must cut.

Write the function `takeMinutes(n, r, t, a, b)` (in Python and C: `take_minutes`), where path `i` goes from mark `a[i]` to mark `b[i]`. Your answer may differ from the right one by `10^-6`, absolute or relative.
