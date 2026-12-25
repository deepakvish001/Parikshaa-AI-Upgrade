A shop adds two entries of a bill. The two entries may have different types: whole rupees and rupees with paise, or two pieces of a label. Sometimes the type of the answer follows from the entries, and sometimes the shopkeeper chooses it.

**Write two function templates.**
- `total(a, b)` returns `a + b`. `a` and `b` may have different types, and the result keeps the type that `a + b` has in C++.
- `totalAs<R>(a, b)` returns a value of type `R`. **First turn `a` into an `R` and `b` into an `R`, then add the two.**

The program around them is written for you. It prints every result with its type (`int`, `long`, `double` or `text`), so a result of the wrong type is a wrong answer. Turning a `double` into a whole number drops the part after the point: `2.75` gives `2` and `-2.75` gives `-2`.
