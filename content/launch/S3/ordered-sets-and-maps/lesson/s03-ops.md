The core calls for a container of n keys:

| Operation | C++ `set` / `map` | Java `TreeSet` / `TreeMap` | Cost |
|---|---|---|---|
| add | `s.insert(x).second`: true if new | `s.add(x)`: true if new | O(log n) |
| is x there? | `s.count(x)` | `s.contains(x)` | O(log n) |
| remove x | `s.erase(x)`: how many removed | `s.remove(x)`: true if removed | O(log n) |
| smallest, largest | `*s.begin()`, `*s.rbegin()` | `s.first()`, `s.last()` | O(1) in C++, O(log n) in Java |
| map: set a value | `m[k] = v` | `m.put(k, v)` | O(log n) |
| map: read a value | `m.at(k)`, `m.find(k)` | `m.get(k)`, `m.getOrDefault(k, d)` | O(log n) |

A set keeps each key once. A map keeps 1 value per key, and a 2nd assignment replaces it. On an empty set `*s.begin()` is undefined behaviour and `s.first()` throws `NoSuchElementException`, so check `empty()` or `isEmpty()` first.

**Worked example 1: a set of numbers and a map of marks.** 6 inserts leave 4 values; the 2 repeats report "already there". The loop prints 7 19 42 88, sorted, though they went in as 42, 7, 19, 88. Erasing 42 a 2nd time reports "not there", not an error. In the map, arjun's 91 becomes 95, and names print in alphabetical order. The last 2 lines show the C++ trap: `count` reads without adding, but `marks["kabir"]` creates kabir with 0, so the size goes from 3 to 4. Java's `get` never adds; the Java program calls `putIfAbsent` only to print the same lines.
