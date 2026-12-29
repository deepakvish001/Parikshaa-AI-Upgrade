**Choose a timer or a sensor for each of `n` junctions so that the total of prices and fines is as small as possible, and print it.** At junction `i` a timer costs `timer[i]` rupees and a sensor `sensor[i]` rupees.

There are `m` two-way roads, each with a wish:

- kind `0`: both end junctions should have the **same** kind of controller;
- kind `1`: they should have **different** kinds.

An unmet wish costs a fine of `w` rupees once.

The wishes never contradict each other: every closed loop of roads has an even number of kind `1` roads. Two roads between the same junctions also form a loop.

Write `cheapestSignals(n, timer, sensor, roads)` (in Python and C: `cheapest_signals`) that returns the smallest total.
