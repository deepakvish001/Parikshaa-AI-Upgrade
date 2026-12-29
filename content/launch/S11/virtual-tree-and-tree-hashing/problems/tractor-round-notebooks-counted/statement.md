`n` junctions form a tree rooted at junction `1`; every junction `i ≥ 2` is joined to junction `p_i < i`. A tractor starts at the root, drives over every track and comes back. At a junction it takes the branches not yet driven **one after another, in any order**, and finishes one completely before starting the next.

Its notebook gets `D` for a track driven away from the root and `U` for one driven back. It records no junction numbers.

**How many different notebooks can there be?** Print the number modulo `1000000007`.

Write the function `countRecords(n, parent)` (in Python and C: `count_records`) that returns it.
