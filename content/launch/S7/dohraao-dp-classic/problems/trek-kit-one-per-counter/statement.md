Before a trek, Imran rents gear from a shop with `c` counters. One counter has jackets, another has shoes, another has tents, and so on. Each item has a rent `p` and a comfort score `h`.

The trek leader's rule: he must rent **exactly one item from every counter**. The total rent may be at most `B` rupees.

**Find the largest total comfort he can get.** If even the cheapest choice costs more than `B`, the answer is `-1`.

Write the function `chooseKit(B, counters)` (in Python and C: `choose_kit`) that returns this number.
