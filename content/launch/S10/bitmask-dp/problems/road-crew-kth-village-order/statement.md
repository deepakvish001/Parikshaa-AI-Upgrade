There are `n` villages. Village `1` is the district town, and it already has a road. Some pairs of villages have a mule track between them.

The road crew connects **one village each month** to the road. It can pick a village only if that village has a track to some village that is **already connected**. A **plan** is the list of villages `2..n` in the order they are connected.

The office writes down every possible plan in dictionary order: plans are compared at the first month where they differ, and the smaller village number comes first. The plans are numbered from `1`.

**Find plan number `k`.** If there are fewer than `k` plans, say so.

Write the function `kthPlan(n, tracks, k)` (in Python and C: `kth_plan`) that returns the plan as a list, or an empty list if it does not exist.
