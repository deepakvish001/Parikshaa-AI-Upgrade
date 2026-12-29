A building has `n` rooms; door `i` joins rooms `u` and `v`, can be walked both ways, and locking it needs a guard who is paid `c`. Lock some doors so that there is no walk from room `1` (the gate) to room `n` through unlocked doors. **Find the smallest total guard pay, and, among all choices with that pay, the smallest number of locked doors.**

Write the function `cheapestLock(n, doors)` (in Python and C: `cheapest_lock`) that returns the pay and the number of doors.
