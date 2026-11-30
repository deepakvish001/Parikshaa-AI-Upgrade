Wahi ideas, naamon ke 2 sets me:

| Kaam | C++ | Java |
|---|---|---|
| sorted, bina repeats | `set<int>` | `TreeSet<Integer>` |
| sorted, repeats ke saath | `multiset<int>` | counts ka `TreeMap<Integer, Integer>` |
| key → value | `map<K, V>` | `TreeMap<K, V>` |
| add, hai kya, hatao | `insert`, `count`, `erase` | `add`, `contains`, `remove` |
| sabse chhota, sabse bada | `*s.begin()`, `*s.rbegin()` | `first()`, `last()` |
| ≥ x, > x | `lower_bound(x)`, `upper_bound(x)` | `ceiling(x)`, `higher(x)` |
| ≤ x, < x | `prev(upper_bound(x))`, `prev(lower_bound(x))` | `floor(x)`, `lower(x)` |
| map par | wahi; `it->first`, `it->second` | `ceilingKey`, `floorEntry` waghairah |
| "koi nahi hai" | `end()`, ya `prev` se pehle `begin()` | `null` |
| sabse chhota nikalo | `s.erase(s.begin())` | `pollFirst()`, `pollFirstEntry()` |
| [a, b] ki keys | `lower_bound(a)` se `upper_bound(b)` | `subSet(a, true, b, true)`, `subMap(...)` |
| a se < keys, a se ≥ keys | `begin()` se `lower_bound(a)`, `lower_bound(a)` se `end()` | `headSet(a)`, `tailSet(a)`; `headMap`, `tailMap` |
| ulta kram | `rbegin()` se `rend()` | `descendingSet()`, `descendingMap()` |
| apna kram | `set<T, Cmp>` | `new TreeSet<>(comparator)` |

Design ka farak: C++ **iterators** deta hai, positions jinhe `++` aur `--` se chalate ho; Java **values** (ya `null`) aur **views** deta hai. To "x ke theek neeche wali value" C++ me 1 step peeche hai aur Java me apna alag method.
