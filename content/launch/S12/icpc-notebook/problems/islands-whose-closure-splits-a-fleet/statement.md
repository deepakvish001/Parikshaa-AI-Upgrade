There are `n` islands and `m` two-way channels, and every island can be reached from every other. A fleet has ships anchored at `k` different islands.

A storm may close **one** island: no ship may pass through it, and a ship anchored there is left out. The closed island **splits the fleet** if, after closing it, some two of the remaining ships cannot reach each other.

**For each of `q` fleets, count the islands whose closure would split it.** Each fleet is asked on its own.

Write the function `splitters(n, channels, fleets)` that returns one count for each fleet.
