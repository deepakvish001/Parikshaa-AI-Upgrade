A network has `n` towers and `m` cables. Tower `1` stands next to the control room. A tower is **heard** if it is standing and some path of cables through standing towers leads from it to tower `1`.

A cyclone brings down `d` towers, one at a time, in the order given. These are different towers, and tower `1` never falls. A fallen tower carries no signal.

**For every tower, find the number of the fall after which it was not heard for the first time.** The falls are numbered `1` to `d`. A tower's own fall also counts. Print `0` for a tower that was not heard even before the cyclone, and `-1` for a tower that is still heard after all `d` falls.

Write the function `lostAfter(n, cables, falls)` (in Python and C: `lost_after`) that returns `n` numbers, for towers `1` to `n`.
