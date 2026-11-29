The ideas match. What `=` does does not.

| | C++ | Java |
|---|---|---|
| Plain data | `struct` (public by default), aggregate init `{a, b}` | `record` (Java 16+) or a `static class` |
| Filling fields | initializer list `: x(x), y(y)` | `this.x = x;` in the constructor |
| `b = a` | copies the data | copies the reference: 2 names, 1 object |
| Passing a big object | `const T&`, or it is copied | always the reference |
| Natural order | `operator<` for `sort`, `set`, `map` | `Comparable<T>` with `compareTo` |
| Other order | a lambda | a `Comparator` |
| Equality | only after you write `operator==` | `==` is "same object"; `equals` and `hashCode` for contents |

**C++:** `struct` is public by default. Use the initializer list, overload `operator<` for `sort` and `set`, and use `{a, b}` aggregate init for plain data. A `static` member also needs 1 definition outside the struct, `int Point::created = 0;`, or `inline static` in C++17.

**Java:** everything lives in a class. `record` (Java 16+) for small data, `Comparable<T>` with `compareTo` for the natural order. The `equals`/`hashCode` contract comes in the S3 hashing chapter. In a contest file, write nested classes as `static class Point`; without `static`, `new Point(...)` inside `static main` does not compile.

> **Note:** 10^6 C++ `Point` values are 1 block of 8 MB. 10^6 Java `Point` objects are separate objects with headers, often 3 times the memory. In very hot loops Java coders sometimes use 2 `int[]` arrays instead.
