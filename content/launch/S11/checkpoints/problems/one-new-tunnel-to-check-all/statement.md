A giant aquarium has `n` pools and `m` tunnels. Each tunnel joins two different pools, and two pools may be joined by several tunnels. A pool may have no tunnel at all.

A diver checks tunnels in one **dive**: he starts in any pool, swims through tunnels one after another, and stops in any pool. In the dive he must swim through **every tunnel exactly once**.

Before the dive the builders add **exactly one** new tunnel between two different pools `u` and `v`. The diver must check the new tunnel too.

**Count the pairs `{u, v}` for which such a dive exists after the new tunnel is added.** The pair `{u, v}` is the same as `{v, u}`. A pair counts even if `u` and `v` are already joined.

Write the function `countNewTunnels(n, a, b)` (in Python and C: `count_new_tunnels`) that returns this count, where tunnel `i` joins `a[i]` and `b[i]`.
