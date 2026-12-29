One road crew starts at village `s` and repairs one road at a time. Find the order in which villages are reached, and the total money spent.

There are `n` villages and `m` damaged roads. A village is **reached** when a repaired road connects it to `s`; at the start only `s` is reached.

Each time:

- The crew looks at all damaged roads that join a reached village to a village not yet reached.
- It repairs the **cheapest** one, and that new village becomes reached.
- If several have the same cheapest cost, it takes the one whose new village has the **smallest number**.

It stops when no such road is left.

**Return the order of reached villages and the total cost.**

Write the function `crewOrder(n, s, roads)` (in Python and C: `crew_order`) that returns both.
