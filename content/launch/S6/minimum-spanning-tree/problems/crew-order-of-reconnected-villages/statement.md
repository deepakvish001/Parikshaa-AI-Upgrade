After a flood there are `n` villages and `m` damaged roads. **One** road crew starts at the depot village `s`. A village is **reached** when a repaired road connects it to the depot; at the start only `s` is reached.

Each time, the crew looks at all damaged roads that join a reached village to a village not yet reached. It repairs the **cheapest** one, and that new village becomes reached. If several of these roads have the same cheapest cost, it takes the one whose new village has the **smallest number**. The crew stops when no such road is left.

**Find the order in which villages are reached, and the total money spent.**

Write the function `crewOrder(n, s, roads)` (in Python and C: `crew_order`) that returns both.
