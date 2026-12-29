Connect `n` villages, numbered `1` to `n`, at the smallest total cost, using `q` cable offers.

Offer `i` has five numbers `a b c d w`: a cable can be laid for `w` rupees between any village from `a` to `b` and any village from `c` to `d`.

- An offer can be used any number of times, for different pairs of villages.
- A cable joins two different villages and works both ways.
- The two blocks may overlap. One end of the cable must be in the first block and the other end in the second block. An offer sells no cable between villages that do not fit this.

**Find the smallest total cost so that every village can reach every other village through the cables. If it cannot be done, return -1.**

Write the function `cheapestNetwork(n, offers)` (in Python and C: `cheapest_network`) that returns this cost.
