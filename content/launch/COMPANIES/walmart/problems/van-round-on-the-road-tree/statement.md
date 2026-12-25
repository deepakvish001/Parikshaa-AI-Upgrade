There are `n` villages joined by `n - 1` two-way roads, and every village can be reached from every other. Village `1` is the district town. Every village `i > 1` has a road of length `len_i` km to village `parent_i`, where `parent_i < i`.

Each day the store sends one van. The van **starts at village `s`** and must deliver in every village of a list, in any order. It may pass through a village or use a road as often as needed. The day **ends at the last delivery**: the van does not come back.

**For every day, find the smallest number of kilometres the van must drive.**

Days are independent. The list may name a village more than once, and it may contain `s`.

Write the function `deliveryRoutes(n, parent, length, days)` (in Python: `delivery_routes`; in C the lists come as flat arrays). Each day holds `s` and its list of stops; return one number for each day.
