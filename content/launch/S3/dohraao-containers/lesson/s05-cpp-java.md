These traps compile without a warning and fail only on some tests.

**C++:**

- `m[key]` on a missing key inserts it with value 0. To read, use `m.count(key)` or `m.find(key)`.
- `multiset::erase(x)` removes every copy. For 1 copy: `ms.erase(ms.find(x))`, after checking `find` is not `end()`.
- `priority_queue` is a max-heap. For the smallest on top, add `greater<int>`.
- `size()` is unsigned: on an empty vector `v.size() - 1` is about 1.8 · 10^19, not −1. Write `(int)v.size() - 1`.
- `lower_bound(s.begin(), s.end(), x)` on a `set` is O(n). The member `s.lower_bound(x)` is O(log n).

**Java:**

- `Integer == Integer` compares objects. Values from −128 to 127 are cached, so `==` passes small tests and fails for 1000. Use `.equals()`.
- `floorKey`, `ceilingKey`, `floor`, `ceiling` and `get` return `null` when nothing fits; `int k = tm.floorKey(x);` then throws a `NullPointerException`. Keep an `Integer` and check it.
- `PriorityQueue` is a min-heap, the opposite of C++. For the largest on top, pass `Collections.reverseOrder()`.
- `ArrayDeque` rejects `null`. Store a sentinel such as −1.
- `list.remove(1)` on a `List<Integer>` removes index 1. For the value: `list.remove(Integer.valueOf(1))`.
- `(a, b) -> b - a` overflows for values like 2 · 10^9 and −2 · 10^9. Write `Integer.compare(b, a)`.

The program shows the safe form of 8 traps; both versions print the same 9 lines.

> **Note:** Hash containers are O(1) only on average. If a hash solution gets TLE on a judge with hacks, switch to `map` / `TreeMap`.
