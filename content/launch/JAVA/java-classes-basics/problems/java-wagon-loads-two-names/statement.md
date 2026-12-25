A goods yard has `n` wagons numbered `1` to `n`. Two arrays name them: `train` and `register`. At the start `train[i]` and `register[i]` are **the same object**.

**Write the classes `Wagon` and `Yard`.**

- `new Wagon(int number, int load)` has the fields `number` and `load`.
- `static void Yard.swapLoads(Wagon a, Wagon b)`: the two wagons exchange their loads. `a` and `b` may be the same wagon; then nothing changes.
- `static void Yard.add(Wagon w, int k)`: add `k` to the load of `w`. A load never goes below `0`.
- `static Wagon Yard.emptyCopy(Wagon w)`: return a **new** wagon with the same number and load `0`. `w` stays as it is.

The program around your classes is written. After an `emptyCopy` it stores the new wagon in `register[i]` only, so from then on the two arrays may name different objects.
