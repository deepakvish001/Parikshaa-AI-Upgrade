Find the junction whose closing loses the largest number of gate-to-runway paths.

There are `n` junctions and `m` two-way taxiways. Some junctions have a **gate**, some a **runway**, some both or neither. A **flight path** is a pair (gate junction, runway junction) such that a plane can taxi from the first to the second.

**One junction** will be closed. A closed junction cannot be used at all, so every flight path that starts or ends at it is lost, and so is every pair that can no longer reach each other.

**Return the number of lost paths and the junction that loses the most.** On a tie, take the smallest junction.

Write the function `worstJunction(n, gates, runways, edges)` (in Python and C: `worst_junction`) that returns the two numbers.
