**Answer requests on a tree of `n` villages: flip the booths of a whole branch, or report the number of groups of open booths in a branch.**

- Village `1` is the district town. Every other village `i` has one road to its parent village `parent[i]`.
- The **branch** of village `v` is `v` together with all villages below it.
- Each village has one polling booth, open or shut.
- Two open booths are in the same **group** if one can travel between their villages by roads using only villages with open booths.

You get `q` requests, in order:

- `1 v`: in every village of the branch of `v`, an open booth shuts and a shut booth opens.
- `2 v`: look only at the branch of `v` and its roads. **Report the number of groups of open booths in it.**

Write the function `boothGroups(n, parent, open, requests)` (in Python and C: `booth_groups`) that answers the requests of type `2`.
