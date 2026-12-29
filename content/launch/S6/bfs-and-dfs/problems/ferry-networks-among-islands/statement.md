**Find the number of ferry networks.**

- There are `n` islands, numbered `1` to `n`, and `m` ferries. Each ferry joins two islands and runs in both directions.
- A **network** is a group of islands where you can travel from any island of the group to any other, using one or more ferries, and no ferry leaves the group.
- An island with no ferry is a network on its own.

Write `countNetworks(n, u, v)` (in Python and C: `count_networks`). Ferry `i` joins `u[i]` and `v[i]`.
