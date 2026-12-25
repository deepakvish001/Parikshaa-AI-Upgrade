Before a show, the stage crew wants no one to walk from the public gate to the costume room. The building has `n` rooms. Room `1` is the gate and room `n` is the costume room. Door `i` joins rooms `u` and `v` and can be walked both ways. Locking it needs a guard who is paid `c`.

The crew locks some doors so that there is no walk from room `1` to room `n` through unlocked doors.

**Find the smallest total guard pay, and, among all choices with that pay, the smallest number of locked doors.**

Write the function `cheapestLock(n, doors)` (in Python and C: `cheapest_lock`) that returns the pay and the number of doors.
