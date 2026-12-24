A lake has `n` islands, numbered `1` to `n`. There are `m` ferries. Each ferry joins two islands and runs in both directions.

A **network** is a group of islands where you can travel from any island to any other island of the group, using one or more ferries, and no ferry leaves the group. An island with no ferry is a network on its own.

**Find the number of networks.**

Write the function `countNetworks(n, u, v)` (in Python and C: `count_networks`). Ferry `i` joins `u[i]` and `v[i]`.
