A mountain area has `n` villages and `n - 1` roads. Village `1` is the check post. Every other village `v` has a road to its **upper village** `parent[v]`, and going upward always ends at village `1`.

A patrol starts at village `1`, walks along the roads and visits every village. It follows one rule: after it has gone down a road, **it comes back up that road only when every village below the road has been visited**. The patrol may choose the lower roads of a village in any order.

A logbook `log` lists all `n` villages, each once, in some order. The log is **possible** if it can be exactly the order in which such a patrol first visits the villages.

The clerk keeps correcting the logbook. There are `q` corrections: correction `(i, j)` swaps the entries at positions `i` and `j` (positions start at 1). Corrections stay, one after another.

**After every correction, say whether the logbook is now possible.**

Write the function `checkLog(n, parent, log, swaps)` (in Python and C: `check_log`) that returns for every correction `1` if the logbook is possible and `0` if not.
