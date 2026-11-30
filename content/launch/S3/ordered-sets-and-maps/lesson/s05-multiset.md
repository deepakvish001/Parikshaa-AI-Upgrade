A set drops repeats, but many problems need them: equal prices, heights, the values in a sliding window. C++ has `multiset`. Java has none, so we use a `TreeMap<Integer, Integer>` from each value to its number of copies.

| Task | C++ `multiset<int> ms` | Java `TreeMap<Integer, Integer> cnt` |
|---|---|---|
| add 1 copy | `ms.insert(x)` | `cnt.merge(x, 1, Integer::sum)` |
| remove 1 copy | `ms.erase(ms.find(x))` | `cnt.computeIfPresent(x, (k, c) -> c == 1 ? null : c - 1)` |
| remove every copy | `ms.erase(x)` | `cnt.remove(x)` |
| copies of x | `ms.count(x)`: O(log n + copies) | `cnt.getOrDefault(x, 0)` |
| total size | `ms.size()` | keep your own counter |

The big trap: `ms.erase(x)` with a value removes **every** copy of x. To remove 1 copy, erase the iterator from `find`, and check first that it is not `end()`: erasing `end()` is undefined behaviour.

In Java, returning `null` from the function deletes the key, so no value with 0 copies stays behind. If zeros stayed, `ceilingKey` could return a value that is gone. `cnt.size()` counts distinct values, so keep a total if you need the size with repeats.

**Worked example 3: the values 5, 3, 5, 8, 5.** The multiset holds 3 5 5 5 8, and `count(5)` is 3. Removing 1 copy leaves 3 5 5 8. Removing every 5 takes the 2 copies left, and 3 8 remain. Java prints the same lines by writing each key as many times as its count.
