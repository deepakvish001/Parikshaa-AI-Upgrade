**Count the different loop drives that get the discount.** A city has `n` junctions and `m` two-way toll roads; no two roads join the same pair, and road `i` belongs to company `c_i`.

A **loop drive** takes four different roads through four different junctions and returns to the start. It gets the discount only if **no company is paid twice in a row**; the last and first road also count as in a row. Two opposite roads may have the same company.

Loop drives with the same four roads are the same; start and direction do not matter.

Write `tollLoops(n, k, roads)` (in Python and C: `toll_loops`) that returns this number.
