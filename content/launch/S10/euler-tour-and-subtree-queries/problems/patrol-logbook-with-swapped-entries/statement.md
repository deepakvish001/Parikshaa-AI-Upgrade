After each swap, say whether a list of villages is a possible DFS visiting order.

- `n` villages are joined by `n - 1` roads as a tree. Village `1` is the check post; every other village `v` has a road to its upper village `parent[v]`.
- A patrol starts at village `1` and visits every village. After going down a road, **it comes back up only when every village below that road has been visited**. Lower roads may be taken in any order.
- `log` lists all `n` villages, each once. It is **possible** if it can be exactly the order of first visits.

There are `q` corrections: `(i, j)` swaps the entries at positions `i` and `j` (positions start at 1). Swaps stay.

**After every correction, say whether the log is possible.**

Write the function `checkLog(n, parent, log, swaps)` (in Python and C: `check_log`) that returns `1` for possible and `0` if not, for every correction.
