These calls are the main reason to pick an ordered container. For a value x:

| You want | C++ `set` | Java `TreeSet` | If there is none |
|---|---|---|---|
| smallest value ≥ x | `s.lower_bound(x)` | `s.ceiling(x)` | C++ `end()`, Java `null` |
| smallest value > x | `s.upper_bound(x)` | `s.higher(x)` | the same |
| largest value ≤ x | `prev(s.upper_bound(x))` | `s.floor(x)` | C++: the bound is `begin()` |
| largest value < x | `prev(s.lower_bound(x))` | `s.lower(x)` | the same |

Every row is O(log n). C++ has only the 2 upward calls; the downward answers are 1 step back from them, legal only when the iterator is not `begin()`. Java names all 4, and a `TreeMap` adds `Key` or `Entry`: `ceilingKey`, `floorEntry` and so on. A C++ `map` uses the same bounds, and `it->first`, `it->second` give the key and value.

**Worked example 2: 4 questions for 4 values of x, then grade bands.** In {10, 20, 30, 40}, x = 20 is present, so ≥ and ≤ give 20, > gives 30 and < gives 10. x = 5 has nothing below it and x = 45 nothing above, so those print NONE. Then a map from the lowest score of each band to a grade: "the largest key ≤ score" finds the band, so 79 lands in the band from 60.

> **Note:** In C++ call the member `s.lower_bound(x)`. The free `std::lower_bound(s.begin(), s.end(), x)` gives the same answer but is O(n) on a set: it makes O(log n) comparisons, yet a set iterator moves 1 step at a time, so reaching the middle takes n/2 steps.
