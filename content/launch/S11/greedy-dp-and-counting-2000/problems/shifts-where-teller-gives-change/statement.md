A bank counter sells forms at `50` rupees each. Customers stand in a fixed order, and each one buys one form. Customer `i` pays with one note `a[i]`, which is `50`, `100` or `200`, and must get the exact change back at once.

A **shift** is a non-empty block of consecutive customers. Each shift starts with an **empty** drawer. The teller can give as change only the notes that earlier customers of the same shift have paid (and that she has not given away). She may choose which notes to give.

A shift is **good** if she can give every one of its customers the exact change. **Count the good shifts.**

Write the function `goodShifts(a)` (in Python and C: `good_shifts`).
