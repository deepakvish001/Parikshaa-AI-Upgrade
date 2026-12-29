Count the last stops of a binary tree of routes that have at most `k` switches on the way.

- From a stop the next road goes **left** or **right**, at most one of each.
- A **last stop** has no road going further.
- On the way from the main stop, a **switch** happens each time a road goes to the other side than the road just before it. The first road is never a switch.

**Return the number of last stops whose route has at most `k` switches.**

Write the function `easyLastStops(root, k)` (in Python and C: `easy_last_stops`) that returns this count. `root` is the main stop; the tree is already built for you from the input.
