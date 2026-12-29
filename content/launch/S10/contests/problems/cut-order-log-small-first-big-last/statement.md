Count the ways to cut a list of bill amounts into **clean shifts**.

Every order goes to exactly one shift, and a shift is a run of neighbouring orders. A shift is **clean** if both hold:

- its **first** bill is not larger than any bill in the shift;
- its **last** bill is not smaller than any bill in the shift.

A shift with one order is always clean.

**Return the number of ways to cut the whole list into clean shifts, modulo `1000000007`.** Two ways are different if some cut is in one and not in the other.

Write the function `shiftSplits(bill)` (in Python and C: `shift_splits`).
