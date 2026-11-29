A loop over an ordered container visits the keys in sorted order: O(n) for all n keys, amortised O(1) per step. For reverse order use `rbegin()` to `rend()` in C++, `descendingSet()` or `descendingMap()` in Java.

**A range [a, b].** In C++, start at `lower_bound(a)`, the first key ≥ a, and stop at `upper_bound(b)`, the first key > b. In Java, `subMap(a, true, b, true)` (or `subSet`) gives a **view**: not a copy, but a window on the same tree. `headMap(a)` holds the keys < a and `tailMap(a)` the keys ≥ a.

Finding the start is O(log n); listing k keys adds O(k). Counting the keys in a range is **not** O(log n): `std::distance(lo, hi)` and the `size()` of a Java view both walk the k keys.

**Taking out the smallest:** `s.erase(s.begin())` in C++, `pollFirst()` or `pollFirstEntry()` in Java, which return `null` when empty. `pollLast()` takes the largest.

**Erasing a range** is 1 call: `m.erase(m.lower_bound(a), m.upper_bound(b))` in C++, O(log n + k), or `m.subMap(a, true, b, true).clear()` in Java.

**Worked example 4: a calendar of due days.** Days 5 to 12 give quiz, essay and project; days before 8 give lab and quiz; days from 15 give exam and viva. 2 polls take out lab and quiz. Clearing days 8 to 14 leaves exam and viva.

> **Note:** To erase while looping in C++, write `it = s.erase(it);`, never `s.erase(it); ++it;`. In Java, change the map inside a loop only through the iterator's `remove()`, or you get `ConcurrentModificationException`.
