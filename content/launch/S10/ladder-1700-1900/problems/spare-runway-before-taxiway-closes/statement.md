An airport has `n` junctions joined by `m` two-way taxiways, and every junction can reach every other one. At junction `i` there are `plane[i]` parked planes. Some junctions already have a runway.

Tonight **exactly one** taxiway will be closed, and nobody knows which one. A plane is **stranded** if from its junction no runway can be reached any more.

Before that, the control tower may build **one new runway** at any junction. **Choose the junction so that the worst closure strands as few planes as possible.** Print that worst number and the junction. If several junctions give the same number, take the smallest one.

Write the function `spareRunway(n, plane, edges, runways)` (in Python and C: `spare_runway`) that returns the two numbers.
