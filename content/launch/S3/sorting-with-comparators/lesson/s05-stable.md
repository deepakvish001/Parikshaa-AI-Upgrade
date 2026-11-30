A sort is **stable** if items that tie keep the order they had in the input. It matters only when items tie on the key but differ elsewhere: 2 orders with the same priority, 2 students with the same score.

| Sort | Stable? | Worst case |
|---|---|---|
| C++ `sort` | no | O(n log n) |
| C++ `stable_sort` | yes | O(n log n) with extra memory, a little slower than `sort` |
| Java `Arrays.sort(int[])` and other primitives | not needed: equal ints look the same | see the C++ and Java section |
| Java `Arrays.sort(T[])`, `Arrays.sort(T[], cmp)` | yes | O(n log n) |
| Java `Collections.sort`, `list.sort` | yes | O(n log n) |

**When you need it.**

- **The input order means something.** Orders came in by time and you sort by priority: inside a priority, first come should stay first served.
- **Sorting in passes.** Sort by the second key first, then **stable** sort by the first key. The result is "first key, then second key", because the second pass keeps the order of the first pass inside every tie. Radix sort works this way.
- **Or skip it:** add the index as a last key. `(score, index)` makes every item unique, so any sort gives the stable answer.

**Worked example 4: stable sort and 2 passes.** 6 tasks with priorities are stable sorted by priority: test and plan (both 1) keep their input order, test first. Then the 2-pass trick: sort by name, then stable sort by priority, and the result is priority up, name up: plan before test.

> **Note:** Never trust plain C++ `sort` to keep ties in order. It may do so on a small test and break on a big one, because for 16 items or fewer libstdc++ runs only insertion sort, which happens to be stable.
