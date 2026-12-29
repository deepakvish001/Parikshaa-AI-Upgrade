Write the class template `Pages<T>` with `static long long total(const T& x)` and `static std::string label()`, which works on records nested to any depth.

| `T` | `total(x)` | `label()` |
|---|---|---|
| any number type (the general case) | `x` | `num` |
| `std::string` | the length of the title | `title` |
| `U*` | `0` if `x` is null, else the total of `*x` | `ptr(L)` |
| `std::vector<U>` | the sum of the totals of the elements | `shelf(L)` |
| `std::pair<A, B>` | the total of `first` plus the total of `second` | `pair(LA,LB)` |

`L`, `LA` and `LB` are the labels of `U`, `A` and `B`.

The program builds the records and calls `Pages<T>` on each.
