**"`if (m[x])` only reads."** In C++ it inserts a missing `x` with 0. Use `count`, `find` or `contains`.

**"A hash map is always O(1)."** Only on average, with keys that spread well. If many keys share 1 bucket, each operation is O(n), and tests can be built for that.

**"The map loops in the order I added the keys."** For `unordered_map` and `HashMap` the order is not defined. Sort the keys, or use `LinkedHashMap` or a sorted map.

**"I overrode `equals`, so `HashSet` works."** Without a matching `hashCode`, 2 equal objects land in different buckets and the set keeps both.

**"Rehashing makes inserts O(n)."** 1 insert can be O(n), but n inserts cost O(n) in total: amortised O(1).
