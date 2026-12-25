The city buys a new signal controller for each of its `n` junctions. A controller is of one of two kinds: a **timer** or a **sensor**. At junction `i` a timer costs `timer[i]` rupees and a sensor costs `sensor[i]` rupees.

There are `m` two-way roads. The traffic police have a wish for each road:

- kind `0`: the junctions at its two ends should have the **same** kind of controller;
- kind `1`: the junctions at its two ends should have **different** kinds.

If the wish of a road is not met, the city pays a fine of `w` rupees for that road, once.

The wishes come from an old plan, so they never contradict each other: on every closed loop of roads, the number of roads of kind `1` is even. Two roads between the same two junctions also make a loop.

**Choose a controller for every junction so that the total of all prices and fines is as small as possible, and print that total.**

Write the function `cheapestSignals(n, timer, sensor, roads)` (in Python and C: `cheapest_signals`) that returns the smallest total.
