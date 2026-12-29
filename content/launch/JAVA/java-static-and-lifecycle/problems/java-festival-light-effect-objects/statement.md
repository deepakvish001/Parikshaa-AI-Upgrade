Write the class `Effects` with `static Effect make(String kind, int k)`, which returns a **new** effect object every call. The abstract class `Effect` with `abstract long apply(long x)` is written; an effect takes a brightness `x` and gives a new one.

- `add`: return `x + k`.
- `cap`: return the smaller of `x` and `k`.
- `rise`: return `x + k * c`, where `c` is how many times **this object** has been used, this use included.
- `echo`: return the `x` **this object** got last time; on first use return `k`.

Two effects made with the same kind and `k` are separate: using one never changes the other.
