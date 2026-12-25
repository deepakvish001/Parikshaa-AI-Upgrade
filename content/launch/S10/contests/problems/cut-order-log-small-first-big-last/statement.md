A delivery control room has the bill amounts of all orders of a day, in the order they came. The manager wants to cut this log into **shifts**: every order goes to exactly one shift, and a shift is a run of neighbouring orders.

A shift is **clean** if both of these hold:

- its **first** order has a bill that is not larger than any bill in the shift;
- its **last** order has a bill that is not smaller than any bill in the shift.

A shift with one order is always clean.

**Count the ways to cut the whole log into clean shifts.** Two ways are different if some cut is in one and not in the other. The count can be huge, so return it modulo `1000000007`.

Write the function `shiftSplits(bill)` (in Python and C: `shift_splits`).
