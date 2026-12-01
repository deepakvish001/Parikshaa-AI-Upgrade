**C++:**

- `unordered_map<long long, int> m; m.reserve(2 * n);` sets aside the buckets once, so the map does not rehash again and again as it grows. Call `reserve` before the inserts.
- `m[x]++` creates a missing key with 0, then adds 1. `int c = ++m[x];` gives the new count in the same step.
- **Reading with `m[x]` inserts.** To only read, use `m.find(x)` or `m.count(x)`. Otherwise every lookup of a missing complement adds a useless key.
- Keep pair counts in `long long`, and multiply in it: `1LL * c * (c - 1) / 2`.
- `pair<int,int>` has no hash for `unordered_map`. Pack it into 1 `long long`, or use `map`.
- In C++, `-7 % 3` is `-1`. Use `((x % k) + k) % k` when the key must be from 0 to k - 1.

**Java:**

- `HashMap<Integer, Integer>` boxes every key and count into objects. It is several times slower and bigger than an `int[]`. Prefer an array for small keys, and expect a map to handle about 2·10^5 items in time, not 10^7.
- `getOrDefault(k, 0)` reads with a default. `merge(k, 1, Integer::sum)` counts and returns the new count.
- `computeIfAbsent(key, k -> new ArrayList<>())` makes the group list on first use.
- The signature of a word: `char[] c = w.toCharArray(); Arrays.sort(c); String key = new String(c);`.
- `int c = m.get(k);` throws `NullPointerException` for a missing key, because `get` returns `null`. Use `getOrDefault`.
- `Math.floorMod(x, k)` gives a remainder from 0 to k - 1, even for a negative x.
- Compare 2 `Integer` counts as `int` or with `.equals`. `==` on 2 `Integer` objects can fail above 127.

> **Note:** Both languages walk a hash map in no fixed order. Sort the keys, or use `map`, `TreeMap` or `LinkedHashMap`, whenever the output order matters.
