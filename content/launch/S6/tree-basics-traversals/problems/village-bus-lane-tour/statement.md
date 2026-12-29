Print the stop numbers in the order the school bus picks up children.

- From every stop at most two roads go onward, a left road and a right road.
- On reaching a stop, the bus does **not** pick up there at once.
- First it covers every stop on the left road and comes back.
- Then it picks up at this stop.
- After that it covers every stop on the right road.
- Driving through a stop again does not count.

**Return the stop numbers in pick-up order.**

Write the function `busStops(root)` (in Python and C: `bus_stops`) that returns them as a list. `root` is the top node; the tree is already built for you from the input.
