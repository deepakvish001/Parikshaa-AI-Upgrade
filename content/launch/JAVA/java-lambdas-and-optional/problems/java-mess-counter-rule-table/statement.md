Write two methods for a mess computer.

- `merge(name)` returns a `BiFunction<Integer, Integer, Integer>`: `add` gives `a + b`, `most` the larger, `least` the smaller, `gap` the distance between them (never negative).
- `tokenFor(old, next)` gets the student's old token (`null` if none) and a `Supplier<Integer>` called `next`. Return the old token if there is one, else a new one from `next.get()`.

Every call of `next.get()` prints a fresh token on the machine, so call it **only when a new token is really needed**. A student's token never changes. The program prints at the end how many tokens were printed.
