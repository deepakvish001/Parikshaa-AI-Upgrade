A drawer holds from `0` to `c` rupees. Customer `i` changes the money by `a[i]`: positive is a deposit, negative a withdrawal.

After each customer, if the drawer would hold more than `c`, **the extra is carried to the vault**. If it would hold less than `0`, **the missing money is brought from the vault**. Either way the drawer ends inside `0..c`, and the amount carried is counted.

A **shift** is any non-empty block of consecutive customers. Every shift starts with an empty drawer.

**Add up the money carried, in both directions, over all `n·(n+1)/2` shifts.** Print it modulo `1000000007`.

Write the function `totalCarried(c, a)` (in Python and C: `total_carried`).
