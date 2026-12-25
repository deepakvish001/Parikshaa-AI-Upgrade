A village's farm tracks start at the seed depot, junction `1`, and branch out without ever forming a ring. There are `n` junctions, and every junction `i ≥ 2` is joined by a track to junction `p_i < i`, one step nearer the depot.

A tractor starts at the depot, drives over every track and comes back. At a junction it takes the branches it has not yet driven **one after another, in any order**, and finishes one branch completely before starting the next.

The driver's notebook gets a letter for every track driven: `D` when going away from the depot and `U` when coming back. It records no junction numbers.

**How many different notebooks can there be?** Print the number modulo `1000000007`.

Write the function `countRecords(n, parent)` (in Python and C: `count_records`) that returns it.
