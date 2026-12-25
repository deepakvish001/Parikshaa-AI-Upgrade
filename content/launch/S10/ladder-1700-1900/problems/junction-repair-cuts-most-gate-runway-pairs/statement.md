An airport has `n` junctions and `m` two-way taxiways. Some junctions have a **gate**, some have a **runway**, some have both or neither. A **flight path** is a pair (gate junction, runway junction) such that a plane can taxi from the first to the second.

The control tower will close **one junction** for repair. A closed junction cannot be used at all, so every flight path that starts or ends at it is lost, and so is every pair that can no longer reach each other.

**Which junction loses the most flight paths when closed? Print that number of lost paths and the junction.** If several junctions lose the same number, take the smallest one.

Write the function `worstJunction(n, gates, runways, edges)` (in Python and C: `worst_junction`) that returns the two numbers.
