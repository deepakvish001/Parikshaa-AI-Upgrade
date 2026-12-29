Find the `k`-th possible order, in dictionary order, in which the villages can be connected to a road.

- There are `n` villages. Village `1` already has a road. Some pairs of villages have a track between them.
- Each month one village is connected. It must have a track to some village **already connected**.
- A **plan** is the list of villages `2..n` in the order they are connected.
- Plans are sorted in dictionary order: compare at the first month where they differ, smaller village number first. Plans are numbered from `1`.

**Find plan number `k`.** If there are fewer than `k` plans, say so.

Write the function `kthPlan(n, tracks, k)` (in Python and C: `kth_plan`) that returns the plan as a list, or an empty list if it does not exist.
