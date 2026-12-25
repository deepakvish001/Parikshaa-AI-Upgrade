A town's bus routes start at one main stop and split like a tree. From a stop, the next road goes either **left** or **right**, and there is at most one of each. Every stop has a stop number.

A **last stop** has no road going further. On the way from the main stop to a last stop, a **switch** happens each time a road goes to the other side than the road just before it. The first road is never a switch.

A new driver can take a route only if it has **at most `k` switches**.

**Count the last stops whose route the new driver can take.**

Write the function `easyLastStops(root, k)` (in Python and C: `easy_last_stops`) that returns this count. `root` is the main stop; the tree is already built for you from the input.
