Choose a junction for one new runway so that the worst single taxiway closure strands as few planes as possible.

There are `n` junctions joined by `m` two-way taxiways, and every junction can reach every other one. Junction `i` has `plane[i]` parked planes. Some junctions already have a runway.

**Exactly one** taxiway will be closed, and nobody knows which. A plane is **stranded** if from its junction no runway can be reached any more. The new runway, **one only**, is built before that.

**Return the smallest possible worst number of stranded planes, and the junction.** If several junctions give it, take the smallest one.

Write the function `spareRunway(n, plane, edges, runways)` (in Python and C: `spare_runway`) that returns the two numbers.
