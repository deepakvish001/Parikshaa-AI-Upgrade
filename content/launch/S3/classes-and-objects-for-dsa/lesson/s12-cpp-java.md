The ideas are the same in both languages. What `=` does is not.

| | C++ | Java |
|---|---|---|
| Plain data type | `struct` (members public by default) | a `record` (Java 16+) or a `static class` |
| Hidden data | `class` (members private by default) | `private` fields in any class |
| Filling fields | initializer list `: x(x), y(y)`, or aggregate init `{a, b}` | `this.x = x;` in the constructor, `new` every time |
| `b = a` on objects | copies all the data | copies the reference: 2 names, 1 object |
| Passing a big object | `const T&`, or the whole object is copied | always the reference, never a copy |
| Natural order | `operator<`, used by `sort`, `set`, `map` | `Comparable<T>` with `compareTo` |
| Another order | a compare function or lambda | a `Comparator` |
| Equality | none until you write `operator==` | `==` is "same object"; `equals` and `hashCode` for contents |

**C++:** `struct` is public by default. Fill members in an initializer list, overload `operator<` to use your type in `sort` and `set`, and build plain data with `{a, b}` aggregate init. Pass anything bigger than a few numbers as `const T&`. A `static` data member also needs 1 definition outside the struct, `int Point::created = 0;`, or `inline static int created = 0;` in C++17.

**Java:** every piece of code lives in a class. Use a `record` (Java 16+) for small data that never changes, `Comparable<T>` with `compareTo` for the natural order, and a `Comparator` for any other. The `equals`/`hashCode` contract is taught in the S3 hashing chapter; until then, remember that both must be overridden together, and a record already does it.

> **Note:** Memory differs too. A C++ `vector<Point>` of 10^6 points is 1 block of 8 MB. A Java `Point[]` of 10^6 points is an array of 10^6 references plus 10^6 separate objects, each with a header, often 3 times the memory, spread around the heap. For hot loops over millions of points, Java coders sometimes use 2 `int[]` arrays instead.
