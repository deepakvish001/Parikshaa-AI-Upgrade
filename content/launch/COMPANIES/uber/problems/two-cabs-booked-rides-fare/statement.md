Two cabs serve booked rides in a city on a grid. Driving from `(x1, y1)` to `(x2, y2)` takes `|x1 − x2| + |y1 − y2|` minutes. At time `0` cab 1 is at its start point and cab 2 is at its own.

Ride `i` has a pickup point, a drop point, a ready time `E`, a latest pickup time `L` and a fare `f`. A cab may take a ride only if it reaches the pickup point **no later than `L`**. If it arrives before `E` it waits there until `E`. Then it drives straight to the drop point and becomes free there. A cab carries one ride at a time, and every ride is done by at most one cab. Rides may be skipped.

**Find the largest total fare the two cabs can earn together.** Write the function `twoCabFare(cabs, rides)` (in Python and C: `two_cab_fare`).
