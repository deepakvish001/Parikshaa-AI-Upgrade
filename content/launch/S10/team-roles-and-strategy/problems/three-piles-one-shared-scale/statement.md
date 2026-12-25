A trading team has three members and one weighing scale. Each member holds a **pile** of lot slips. A member can only hand over the top slip of the pile, so the lots of one pile are weighed in pile order. Lots of different piles may be mixed in any way.

A lot needs `d` minutes on the scale and pays a storage fee of `w` rupees for **every minute until it is weighed**: if its weighing ends at minute `F`, its fee is `w · F`. The scale starts at minute `0`, weighs one lot at a time without stopping, and never splits a lot.

**Find the smallest total fee of all lots.**

Write the function `leastFees(piles)` (in Python and C: `least_fees`) that returns it. `piles` holds three lists of pairs `(d, w)`, top slip first. In C the pairs come as arrays `d` and `w`, pile after pile, with the three sizes in `size`.
