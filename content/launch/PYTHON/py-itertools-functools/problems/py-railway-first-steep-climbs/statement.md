Find the first `k` steep climbs in height readings, reading no more than needed. A **steep climb** is a pair of neighbouring readings `a`, `b` with `b - a > limit`.

**Write two functions.**
- `pairs(readings)` is a generator. It yields `(first, second)`, then `(second, third)`, and so on. Do not use `itertools.pairwise`.
- `first_climbs(readings, limit, k)` returns a list of the first `k` steep climbs as pairs, in the order met. If there are fewer, it returns all of them.

`readings` can be read only once. **No reading may be taken that is not needed:** stop reading as soon as the `k`-th climb is found; with `k = 0` read nothing.

The program around your functions counts how many readings were taken.
