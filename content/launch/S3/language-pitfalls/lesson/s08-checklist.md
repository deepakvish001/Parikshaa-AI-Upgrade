Print this, or keep it in your template as a comment. Read it before you submit, and again after a surprise Wrong Answer.

| # | Check | Safe habit |
|---|---|---|
| 1 | Can a product, sum or count pass 2 · 10^9? | `long long` / `long`; `1LL * a * b`, `(long) a * b` |
| 2 | A sum with `accumulate` | start value `0LL` |
| 3 | The middle of `l` and `r` | `l + (r - l) / 2` |
| 4 | `abs` of the smallest value | do it in a wider type |
| 5 | `v.size() - 1`, `i < v.size() - 1` (C++) | `int n = (int) v.size();`, then `i + 1 < n` |
| 6 | A signed value compared with `size()` (C++) | cast the size to `int` |
| 7 | `%` with a value that can be negative | `((a % m) + m) % m`, `Math.floorMod` |
| 8 | `==` on `Integer`, `Long`, `String`, arrays (Java) | `.equals`, `Arrays.equals` |
| 9 | `==` on `char*` (C++) | `strcmp` or `std::string` |
| 10 | Remove inside a for-each (Java) | `it.remove()`, `removeIf` |
| 11 | `erase` inside an iterator loop (C++) | `it = v.erase(it);` |
| 12 | `push_back` while holding an iterator or reference | loop by index |
| 13 | `==` on `double` | `fabs(a - b) < EPS`, or integers |
| 14 | `m[key]` only to read (C++) | `m.count(key)`, `m.find(key)` |
| 15 | Printing a real number | fixed decimals, as the statement asks |

Row 14: in C++, `m[key]` on a missing key **inserts** it with value 0. A read becomes a write, and a later loop over the map sees keys that were never in the input. On our machine, 1 check of `cnt["mango"] == 0` grew a map from size 1 to size 2. Java's `map.get(key)` inserts nothing and returns `null`; unboxing that into an `int` throws. Use `getOrDefault(key, 0)`.
