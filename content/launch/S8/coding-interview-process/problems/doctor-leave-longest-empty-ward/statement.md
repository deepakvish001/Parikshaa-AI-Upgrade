A small hospital ward plans one day of `T` minutes, from minute `0` to minute `T`. There are `n` doctors, numbered from `1`. Doctor `i` is on duty from minute `start` up to minute `end`. Shifts may overlap.

**Exactly one** doctor will take leave, and their whole shift is removed. The ward is **empty** during the minutes that no other doctor covers.

The head nurse wants to know the worst case. **Find the longest unbroken empty time that one leave can cause, and which doctor's leave causes it.** If several doctors cause the same length, take the smallest number.

Write the function `worstLeave(T, shifts)` (in Python and C: `worst_leave`) that returns the length and the doctor.
