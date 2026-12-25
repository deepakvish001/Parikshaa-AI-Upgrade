The mess computer does two jobs. It joins two numbers by a named rule, and it gives every student a token that never changes.

**Write two methods.**

- `merge(name)` returns a `BiFunction<Integer, Integer, Integer>`: `add` gives `a + b`, `most` the larger one, `least` the smaller one, and `gap` the distance between them (never negative).
- `tokenFor(old, next)` gets the student's old token (`null` when there is none) and a `Supplier<Integer>` called `next`. It returns the old token if there is one, and otherwise a new one from `next.get()`.

Every call of `next.get()` prints a fresh token on the machine, so call it **only when a new token is really needed**. The rest of the program is written for you. At the end it prints how many tokens were printed.
