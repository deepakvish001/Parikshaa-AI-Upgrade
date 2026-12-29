Find the edge of a tree whose removal splits it into two parts with the closest totals.

There are `n` villages joined by `n - 1` bridges, so there is exactly one route between any two villages. Every village `i` except village `1` is joined to an older village `parent[i]`; we call that **bridge i**. Village `i` has `people[i]` residents.

Closing one bridge splits the villages into two groups. The **gap** is the difference between the number of residents of the two groups.

**Return the bridge with the smallest gap.** If several bridges have that gap, take the smallest bridge number.

Write the function `evenBridge(n, parent, people)` (in Python and C: `even_bridge`) that returns the bridge number and the gap.
