Think of a register where each new name is written in its alphabetical place, never at the end. Reading it top to bottom always gives sorted order. An ordered set works like that.

| | Sorted array | Ordered: `set` / `TreeSet` | Hash: `unordered_set` / `HashSet` |
|---|---|---|---|
| insert or erase 1 value | O(n): the rest shifts | O(log n) | O(1) average |
| find x | O(log n) | O(log n) | O(1) average |
| first value ≥ x | O(log n) | O(log n) | O(n): scan all |
| loop in sorted order | yes | yes | no |

A sorted array is best when the data never changes: sort once, then binary search. When values come and go between questions, each insert costs O(n), and q changes cost O(n · q). The ordered set keeps both at O(log n).

**What the key needs:** only a way to compare, `<` or a comparator in C++, `compareTo` or a `Comparator` in Java. No hash, so a `pair<int, int>` key works in C++ as it is.

> **Note:** The container calls a and b the same key when neither is smaller. It never calls `==` or `equals`. A comparator that looks at only part of an object merges objects you think are different.
