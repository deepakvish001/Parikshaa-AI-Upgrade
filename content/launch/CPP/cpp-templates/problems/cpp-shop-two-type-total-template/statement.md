Write two function templates that add two entries of a shop bill, which may have different types.

- `total(a, b)` returns `a + b`. `a` and `b` may have different types, and the result keeps the type that `a + b` has in C++.
- `totalAs<R>(a, b)` returns a value of type `R`. **First turn `a` into an `R` and `b` into an `R`, then add the two.**

The program prints every result with its type (`int`, `long`, `double` or `text`), so a result of the wrong type is a wrong answer. Turning a `double` into a whole number drops the part after the point: `2.75` gives `2` and `-2.75` gives `-2`.
