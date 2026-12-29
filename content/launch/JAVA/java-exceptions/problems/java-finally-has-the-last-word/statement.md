Write `static int wash(Washer m, int clothes)`: lock the washing machine's door, spin once, and leave it clean whatever happens.

`Washer` methods: `lock()` shuts and locks the door; `spin(clothes)` washes, adds the minutes run to the meter and may throw; `meter()` gives the minutes; `reset()` sets the meter to 0; `unlock()` opens the door.

- Spin works: return the minutes on the meter for this wash.
- `spin` throws `IllegalStateException` (too many clothes): return `-1`.
- `spin` throws `PowerCut`: do not handle it; the caller does.

In **all three** cases the meter must be 0 and the door open when the method is over.
