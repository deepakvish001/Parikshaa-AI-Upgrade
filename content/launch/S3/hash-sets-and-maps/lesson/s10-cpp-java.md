**C++:**

- `m[key]++` is the most common contest line: a new key starts at 0, then goes up.
- **Reading with `m[key]` inserts.** `if (m[x] > 0)` on a missing `x` adds `x` with 0, so the size grows, and on a `const` map it does not compile. Read with `m.count(x)`, `m.find(x)`, or `m.contains(x)` in C++20.
- `unordered_set<int>` has `insert`, `count`, `find`, `erase`; `insert(x).second` says if `x` was new.
- `pair` has no built-in hash. Use `map`, or pack 2 ints into 1 `long long`.
- GCC's `std::hash<int>` returns the number itself, so crafted tests can push many keys into 1 bucket. Anti-hash tests and custom hashes are in S4 `hashing-pitfalls`.

**Java:**

- `HashMap<Integer,Integer>` boxes every key and value, and each entry is a node object: several times the memory of an `int[]`, and slower. For small integer keys, use an array.
- `getOrDefault(k, 0)` reads with a default, `merge(k, 1, Integer::sum)` counts, `computeIfAbsent(k, z -> new ArrayList<>())` makes a list on first use. `get` on a missing key returns `null`, so `int c = m.get(k)` throws `NullPointerException`.
- **equals/hashCode contract:** objects that are `equals` must have the same `hashCode`. Override both, or use a `record`. Never change a key after it is in a map.
- **Iteration order is not defined**; it can change with the capacity or the Java version. `LinkedHashMap` keeps insertion order, `TreeMap` sorted order. Every program in this lesson sorts the keys before printing.
- Since Java 8 a chain of more than 8 keys (in a table of at least 64 buckets) becomes a small tree. That limits the damage of bad hashes, but it is no promise of O(1).

> **Note:** Compare 2 `Integer` values with `.equals` or as `int`. `==` compares references and can fail outside −128 to 127.
