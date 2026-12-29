A battery holds `B` units and the shift starts full. Rides come in order, and ride `i` uses `d` units. The battery must **never have fewer than `R` units** after a ride. **Find the number of charging stops, the number of rides done, and the charge left at the end.**

For each request, in order:

1. If `d + R > B`, the ride is **declined**. Nothing changes.
2. Otherwise, if `charge - d < R`, first make **one charging stop**, which fills the battery to `B`.
3. Then do the ride; the charge drops by `d`.

There is no charging at any other time, so no stop after the last ride.

Write the function `runShift(B, R, d)` (in Python and C: `run_shift`) that returns these three numbers.
