A trading team has one weighing scale. The day is cut into slots `1, 2, 3, ...`, and the scale can weigh exactly one lot in each slot. Lot slips reach the team desk **one at a time**, all before slot 1 begins. A slip says `d p`: the lot earns `p` rupees of commission if it is weighed in one of the slots `1..d`, and nothing otherwise.

After each new slip the team plans again from nothing: any of the lots seen so far may be picked, each in its own slot. **After every slip, print the largest total commission that the lots seen so far can earn.**

Write the function `bestAfterEach(d, p)` (in Python and C: `best_after_each`) that returns all these totals.
