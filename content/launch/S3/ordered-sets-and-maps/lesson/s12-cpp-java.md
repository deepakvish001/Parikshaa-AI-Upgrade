**C++:**

- `multiset::erase(x)` removes **all** copies of x. For 1 copy: `auto it = ms.find(x); if (it != ms.end()) ms.erase(it);`.
- `m[key]` on a missing key inserts it with an empty value. To read without changing the map, use `count`, `find` or `contains` (C++20).
- `std::lower_bound(s.begin(), s.end(), x)` on a `set` or `map` is O(n); `s.lower_bound(x)` is O(log n). The same holds for `upper_bound`.
- A bound can be `end()`, and `prev(it)` needs `it != begin()`. Reading a bad iterator is undefined behaviour, often a wrong answer, not a crash.
- Set keys are `const`: to change one, erase it and insert the new value.

**Java:**

- `floor`, `ceiling`, `higher`, `lower`, `floorKey`, `ceilingKey` and the like return `null` when there is no answer, so `int k = m.floorKey(x);` throws `NullPointerException` while unboxing. Store an `Integer` and test it. `first()` and `firstKey()` throw `NoSuchElementException` when empty.
- `TreeSet` keeps no duplicates: `add` of a present value returns false. For repeats use a count map.
- `pollFirstEntry()` and `pollLastEntry()` take out the smallest or largest entry in O(log n), or return `null`.
- `subMap`, `headMap` and `tailMap` are **views**: a change through the view changes the map, and the other way round. A key outside the view's range throws `IllegalArgumentException`.
- Keys and values are boxed objects in tree nodes: several times the memory of plain arrays.

> **Note:** Compare 2 `Integer` results with `.equals`, not `==`, which compares references and can fail outside −128 to 127.
