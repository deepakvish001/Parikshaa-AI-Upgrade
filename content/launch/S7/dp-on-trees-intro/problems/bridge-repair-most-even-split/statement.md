A valley has `n` villages joined by `n - 1` bridges, so there is exactly one route between any two villages. Every village `i` except village `1` was joined by a bridge to an older village `parent[i]`. We call it **bridge i**. Village `i` has `people[i]` residents.

The repair team will close one bridge. This splits the villages into two groups. The **gap** is the difference between the number of residents of the two groups.

**Find the bridge with the smallest gap.** If several bridges have that gap, take the smallest bridge number.

Write the function `evenBridge(n, parent, people)` (in Python and C: `even_bridge`) that returns the bridge number and the gap.
