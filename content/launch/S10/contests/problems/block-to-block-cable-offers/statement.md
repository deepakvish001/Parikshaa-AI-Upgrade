A telecom company wants to connect `n` villages that stand along a highway, numbered `1` to `n`. A contractor has made `q` offers. Offer `i` has five numbers `a b c d w`: he will lay a cable for `w` rupees between any village from `a` to `b` and any village from `c` to `d`.

An offer can be used any number of times, for different pairs of villages. A cable joins two different villages and works in both directions. The two blocks of an offer may overlap. One end of the cable must be a village of the first block and the other end a village of the second block. So an offer does not sell a cable between two villages unless they fit this rule.

**Find the smallest total cost so that every village can reach every other village through the cables. If it cannot be done, return -1.**

Write the function `cheapestNetwork(n, offers)` (in Python and C: `cheapest_network`) that returns this cost.
