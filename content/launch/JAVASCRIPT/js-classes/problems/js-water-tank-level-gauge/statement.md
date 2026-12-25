The hostel water tank holds `cap` litres. The staff treat it like plain data, `tank.level = 40`, but **the level must always stay between `0` and `cap`**.

**Write the class `Tank`.** `new Tank(cap)` is empty. It has these accessors:

- `level`: get and set. A value set below `0` becomes `0`; above `cap` becomes `cap`.
- `free`: get and set. It is the empty space, `cap - level`. Setting `free` sets the level so that the empty space is that value, and then the same limits apply.
- `percent`: get only. It is `level * 100 / cap`, rounded down.
- `changes`: get only. It counts the sets (of `level` or `free`) after which the level was different from before.

The program around the class is written for you. It also tries `tank.percent = x`, which must have no effect.
