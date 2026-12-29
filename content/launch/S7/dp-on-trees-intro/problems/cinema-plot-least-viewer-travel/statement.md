Find the allowed node of a tree from which the total weighted distance to everyone is smallest.

There are `n` villages joined by `n - 1` roads, so there is exactly one route between any two villages. Every village `i` except village `1` has a road of `length[i]` km to the village `parent[i]`. Village `i` has `viewers[i]` film lovers.

One cinema can be built only in a village with a free plot: `plot[i]` is `1` if village `i` has one, else `0`. At least one village has a plot. The **travel cost** of a village is the sum, over all viewers, of the distance from their home village to it.

**Return the village with a plot that has the smallest travel cost.** If several have it, take the smallest village number.

Write the function `cinemaSpot(n, parent, length, viewers, plot)` (in Python and C: `cinema_spot`) that returns the village and its travel cost.
