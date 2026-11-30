Worked examples 1 to 4 are in the sections on hashing, collisions, load factor and patterns. The 5th is an **API drill**: a fixed list of calls. Say what each line prints, then check.

**Worked example 5: insert, find, count and erase.**

| Call | C++ | Java | Prints |
|---|---|---|---|
| insert 5, insert 8 | `s.insert(x).second` | `s.add(x)` | added, added |
| insert 5 again | false | false | already there |
| count 5, count 7 | `s.count(x)` | `s.contains(x)` | 1, 0 |
| erase 8, erase 8 | `s.erase(8)`: 1, then 0 | `s.remove(8)`: true, then false | 1 removed, 0 removed |
| size | `s.size()` | `s.size()` | 1 |

In the stock map, a 2nd assignment to "pen" overwrites it, so pen ends at 7. `stock["ink"] += 2` creates "ink" with 0 and adds 2; Java's `merge` does the same. Looking up "cap" with `find` or `get` reports absent and does **not** add it, so the size stays 2. Erasing a missing key is not an error: it reports 0.
