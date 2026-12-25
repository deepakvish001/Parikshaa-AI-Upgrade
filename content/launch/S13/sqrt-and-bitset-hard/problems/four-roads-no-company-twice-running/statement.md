A city has `n` junctions and `m` two-way toll roads. Each road joins two different junctions, no two roads join the same pair, and road `i` belongs to toll company `c_i`.

A **loop drive** starts at a junction, takes four different roads, passes four different junctions and comes back to the start. The toll pass gives a discount only when **no company is paid twice in a row**. The drive is a loop, so its last road and its first road also count as "in a row". The same company may own the two opposite roads.

Two loop drives are the same when they use the same four roads. The start and the direction do not matter.

**Count the different loop drives that get the discount.**

Write the function `tollLoops(n, k, roads)` (in Python and C: `toll_loops`) that returns this number.
