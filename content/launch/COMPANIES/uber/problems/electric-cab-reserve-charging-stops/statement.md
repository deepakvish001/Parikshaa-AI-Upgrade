Sunita drives an electric cab. A full battery holds `B` units, and she starts the shift full. Ride requests come one after another, and ride `i` uses `d` units.

The company has a safety rule: the battery must **never have fewer than `R` units** after a ride. For each request, in order:

1. If even a full battery cannot do it safely (`d + R > B`), she **declines** it. Nothing changes.
2. Otherwise, if the present charge is not enough (`charge - d < R`), she first makes **one charging stop**, which fills the battery to `B`.
3. Then she does the ride, and the charge drops by `d`.

She never charges at any other time, so there is no stop after the last ride.

**Find the number of charging stops, the number of rides she does, and the charge left at the end.**

Write the function `runShift(B, R, d)` (in Python and C: `run_shift`) that returns these three numbers.
