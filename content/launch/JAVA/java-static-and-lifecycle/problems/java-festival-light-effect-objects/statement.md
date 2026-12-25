A festival stage has light effects. An effect takes a brightness `x` and gives back a new brightness. The abstract class `Effect` with the method `abstract long apply(long x)` is already written.

**Write the class `Effects` with the static method `Effect make(String kind, int k)`.** Every call returns a new effect object. The kinds are:

- `add`: returns `x + k`.
- `cap`: returns the smaller of `x` and `k`.
- `rise`: returns `x + k * c`, where `c` is how many times **this object** has been used, this use included.
- `echo`: returns the `x` that **this object** got the last time. On its first use it returns `k`.

Two effects made with the same kind and `k` are separate: using one never changes the other. The program that reads the input and prints is written for you.
