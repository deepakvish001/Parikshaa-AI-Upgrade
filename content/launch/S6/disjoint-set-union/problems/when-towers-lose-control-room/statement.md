**For every tower, find the number of the fall after which it was not heard for the first time.**

- There are `n` towers and `m` cables. Tower `1` is next to the control room.
- A tower is **heard** if it is standing and some path of cables through standing towers leads from it to tower `1`.
- `d` different towers fall one at a time, in the order given. Tower `1` never falls. A fallen tower carries no signal.
- Falls are numbered `1` to `d`. A tower's own fall also counts.
- Print `0` for a tower not heard even before the first fall, and `-1` for one still heard after all `d` falls.

Write `lostAfter(n, cables, falls)` (in Python and C: `lost_after`) that returns `n` numbers, for towers `1` to `n`.
