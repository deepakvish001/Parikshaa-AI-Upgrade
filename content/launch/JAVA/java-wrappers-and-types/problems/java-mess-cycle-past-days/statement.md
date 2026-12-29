**Write two methods** for a menu that repeats every `m` days. `static int roundOf(int day, int m)` returns the round of `day`. `static int slotOf(int day, int m)` returns its slot, from `0` to `m-1`.

Day `0` is the first day of round `0`, and it uses slot `0`. Days `0` to `m-1` form round `0`, the next `m` days round `1`. The days **before** day `0` are negative: days `-m` to `-1` form round `-1`.

The program prints both for every day asked.
