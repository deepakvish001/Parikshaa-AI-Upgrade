A counter sells forms at `50` rupees each. Customer `i` pays with one note `a[i]`, which is `50`, `100` or `200`, and must get the exact change back at once.

A **shift** is a non-empty block of consecutive customers, and each shift starts with an **empty** drawer. Change can be given only in notes that earlier customers of the same shift paid (and that were not given away). The teller may choose which notes to give.

A shift is **good** if every one of its customers can get exact change. **Count the good shifts.**

Write the function `goodShifts(a)` (in Python and C: `good_shifts`).
