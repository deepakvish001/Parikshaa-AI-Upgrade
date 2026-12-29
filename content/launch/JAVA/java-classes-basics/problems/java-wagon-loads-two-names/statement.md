Write `Wagon` and `Yard`, whose methods change wagon loads. Arrays `train` and `register` name `n` wagons, numbered `1` to `n`; at the start `train[i]` and `register[i]` are **the same object**.

- `new Wagon(int number, int load)` has fields `number` and `load`.
- `static void Yard.swapLoads(Wagon a, Wagon b)`: exchange their loads. If `a` and `b` are the same wagon, nothing changes.
- `static void Yard.add(Wagon w, int k)`: add `k` to the load of `w`, never below `0`.
- `static Wagon Yard.emptyCopy(Wagon w)`: return a **new** wagon with the same number and load `0`; `w` is unchanged.

After an `emptyCopy` the program stores the new wagon in `register[i]` only.
