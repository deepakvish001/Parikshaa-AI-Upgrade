A library computer keeps its records in many shapes: a plain page number, a title, a pointer to a record that may be missing, a shelf of records, a pair of records, and shapes inside shapes.

**Write the class template `Pages<T>`** with two static functions, `static long long total(const T& x)` and `static std::string label()`:

| `T` | `total(x)` | `label()` |
|---|---|---|
| any number type (the general case) | `x` | `num` |
| `std::string` | the length of the title | `title` |
| `U*` | `0` if `x` is null, else the total of `*x` | `ptr(L)` |
| `std::vector<U>` | the sum of the totals of the elements | `shelf(L)` |
| `std::pair<A, B>` | the total of `first` plus the total of `second` | `pair(LA,LB)` |

Here `L`, `LA` and `LB` are the labels of `U`, `A` and `B`. A shape may be nested to any depth.

The program around it is written for you: it builds the records and calls `Pages<T>` on each.
