The hostel has one washing machine of class `Washer`. It has these methods:

- `lock()` shuts and locks the door.
- `spin(clothes)` washes. It adds the minutes it ran to the meter. It may throw.
- `meter()` gives the minutes on the meter.
- `reset()` sets the meter to 0.
- `unlock()` opens the door.

**Write the method `static int wash(Washer m, int clothes)`.** It locks the door and spins once.

- If the spin works, return the minutes on the meter for this wash.
- If `spin` throws `IllegalStateException` (too many clothes), return `-1`.
- If `spin` throws `PowerCut`, your method must not handle it: the caller does.

In **all three** cases the meter must be 0 and the door open when the method is over.

The program around the method calls it for every student and prints what happened, then the meter and the door.
