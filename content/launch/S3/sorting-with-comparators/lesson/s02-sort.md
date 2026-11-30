**C++.** `sort(first, last)` sorts the range `[first, last)`: `first` is included and `last` is not. For a whole vector that is `sort(v.begin(), v.end())`; for a plain array `int a[n]` it is `sort(a, a + n)`. The default order is ascending, using `<`.

- **Descending:** `sort(v.begin(), v.end(), greater<int>())`, or sort the reversed view: `sort(v.rbegin(), v.rend())`.
- **Part of the data:** `sort(v.begin() + l, v.begin() + r)` sorts only positions l to r − 1.
- **Strings** compare letter by letter by character code, so every capital letter comes before every small letter: "Zoe" < "apple".

`sort` is an **introsort**: a quicksort that switches to heap sort if it goes too deep. So it is O(n log n) even on the worst input. It is **not stable**: equal items can come out in any order.

**Java.** `Arrays.sort(a)` sorts a whole array, `Arrays.sort(a, from, to)` sorts `[from, to)`, and `Collections.sort(list)` or `list.sort(null)` sorts a `List`. The algorithm depends on the type:

| What you sort | Algorithm | Stable? | Comparator allowed? |
|---|---|---|---|
| `int[]`, `long[]`, `double[]` | dual-pivot quicksort | no (and it cannot matter) | no |
| `Integer[]`, `String[]`, any object array | TimSort (merge-based) | yes | yes |
| `List` via `Collections.sort` / `list.sort` | TimSort (merge-based) | yes | yes |

A primitive array has **no descending sort and no comparator**. Sort it and reverse it, or use a boxed array: `Arrays.sort(boxed, Collections.reverseOrder())`.

**Worked example 1: ascending, descending and a range.** 6 marks are sorted up, then down. Only positions 2, 3 and 4 of a second array are sorted: 7, 1, 8 becomes 1, 7, 8. Last, 4 words show "Zoe" before "apple".

> **Note:** The cost is O(n log n) **comparisons**. A comparison of 2 strings can read up to L characters, so sorting n strings of length L is O(L · n log n).
