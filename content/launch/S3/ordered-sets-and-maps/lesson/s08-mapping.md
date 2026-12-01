The same ideas under 2 sets of names:

| Task | C++ | Java |
|---|---|---|
| sorted, no repeats | `set<int>` | `TreeSet<Integer>` |
| sorted, with repeats | `multiset<int>` | `TreeMap<Integer, Integer>` of counts |
| key → value | `map<K, V>` | `TreeMap<K, V>` |
| add, has, remove | `insert`, `count`, `erase` | `add`, `contains`, `remove` |
| smallest, largest | `*s.begin()`, `*s.rbegin()` | `first()`, `last()` |
| ≥ x, > x | `lower_bound(x)`, `upper_bound(x)` | `ceiling(x)`, `higher(x)` |
| ≤ x, < x | `prev(upper_bound(x))`, `prev(lower_bound(x))` | `floor(x)`, `lower(x)` |
| on a map | the same; `it->first`, `it->second` | `ceilingKey`, `floorEntry` and so on |
| "there is none" | `end()`, or `begin()` before `prev` | `null` |
| take out the smallest | `s.erase(s.begin())` | `pollFirst()`, `pollFirstEntry()` |
| keys in [a, b] | `lower_bound(a)` to `upper_bound(b)` | `subSet(a, true, b, true)`, `subMap(...)` |
| keys < a, keys ≥ a | `begin()` to `lower_bound(a)`, `lower_bound(a)` to `end()` | `headSet(a)`, `tailSet(a)`; `headMap`, `tailMap` |
| reverse order | `rbegin()` to `rend()` | `descendingSet()`, `descendingMap()` |
| your own order | `set<T, Cmp>` | `new TreeSet<>(comparator)` |

The design difference: C++ gives **iterators**, positions you move with `++` and `--`; Java gives **values** (or `null`) and **views**. So "the value just below x" is 1 step back in C++ and its own method in Java.
