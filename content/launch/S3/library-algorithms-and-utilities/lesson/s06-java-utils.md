`Arrays` works on arrays, `int[]` included. `Collections` works on a `List` of objects.

| Java | C++ | Cost |
|---|---|---|
| `Arrays.sort(a)` | `sort` | O(n log n) |
| `Arrays.fill(a, x)` | `fill` | O(n) |
| `Arrays.binarySearch(a, x)` | `lower_bound` | O(log n) |
| `Arrays.setAll(a, i -> i)` | `iota` | O(n) |
| `Collections.max(list)`, `min` | `*max_element`, `*min_element` | O(n) |
| `Collections.frequency(list, x)` | `count` | O(n) |
| `Collections.reverse(list)` | `reverse` | O(n) |
| `Collections.swap(list, i, j)` | `swap(v[i], v[j])` | O(1) |
| `Collections.sort(list)` | `stable_sort` | O(n log n) |

Details that matter:

- `Arrays.sort` on `int[]` is a quicksort, not stable. On `Integer[]` or a `List` it is a stable merge sort.
- `Collections.max` and `min` throw `NoSuchElementException` on an empty list. C++ `max_element` returns `end`, and `*end` is undefined behaviour.
- `Collections.frequency` compares with `equals`, so boxed values work. `==` on 2 `Integer` objects compares references and fails for most values above 127.
- There is no `Arrays.reverse` or `Arrays.max` for `int[]`. Write a loop, or use `Arrays.stream(a).max().getAsInt()`.

**A tour of the utilities.** Both programs run the calls of the table on 5 values and print the same lines.
