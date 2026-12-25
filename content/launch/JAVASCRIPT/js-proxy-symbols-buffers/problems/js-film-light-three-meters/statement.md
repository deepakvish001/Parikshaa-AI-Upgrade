A film set has `n` lamps. The light board keeps **three meters** for every lamp. All start at `0`. A command gives a number `x`, which may have a fraction. Each meter works out a new value `v` from **its own** old value (`SET`: `v = x`, `ADD`: `v = old + x`) and keeps it by its own rule:

- **dimmer**, `0` to `255`: it stops at the ends. Below `0` it keeps `0`, above `255` it keeps `255`. A fraction is rounded to the nearest whole number; an exact half goes to the **even** neighbour.
- **counter**, `0` to `255`: the fraction is cut off (toward zero), then the number wraps around, so `256` becomes `0` and `-1` becomes `255`.
- **trim**, `-128` to `127`: the same cutting and wrapping, so `128` becomes `-128`.

**Write the class `LightBoard`**: `new LightBoard(n)`, `set(i, x)`, `add(i, x)` and `read(i)`, which returns the array `[dimmer, counter, trim]` of lamp `i` (`0 ≤ i < n`). The program around it prints `read(i)` after every command.
