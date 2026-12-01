**C++:**

- Keep `pre` and the answer in `long long`. With `int`, 2·10^5 values of 10^9 overflow, and 2 different prefixes can wrap onto the same `int`.
- `unordered_map<long long, int> seen; seen.reserve(2 * n);` sets aside the buckets once.
- Read with `seen.find(pre - k)` or `seen.count(pre - k)`. `seen[pre - k]` inserts a missing key with 0, and the map fills up with keys nobody added.
- For "longest", store only if absent: `if (!first.count(pre)) first[pre] = i;`, or `first.emplace(pre, i);`, which does nothing when the key is there.
- The safe remainder: `((pre % k) + k) % k`. `pre % k` alone is negative for a negative `pre`.

**Java:**

- Use `HashMap<Long, Integer>` with a `long pre`. An `int` prefix overflows, and the count can pass 2147483647, so `count` is a `long`.
- **The silent miss.** With a `HashMap<Long, Integer>`, `seen.getOrDefault(x, 0)` for an `int x` boxes x as an `Integer`. An `Integer` never equals a `Long`, so the lookup always returns 0. No error, just a wrong answer. Make every key expression a `long`: `pre - k` with `long pre` is safe.
- Start the map with `seen.put(0L, 1)`. `seen.put(0, 1)` does not compile for a `Long` key, which is good.
- `merge(pre, 1, Integer::sum)` counts. `putIfAbsent(pre, i)` keeps the first index.
- `Math.floorMod(pre, k)` gives the remainder from 0 to k - 1, even for a negative `pre`.
- A boxed `HashMap` handles about 2·10^5 steps in time. For a small key range, like a remainder mod 100, an `int[]` or `long[]` is faster.

> **Note:** Both languages compute `pre - k` from the prefix you already hold. Never rebuild a prefix array and then search it in a loop: that is the O(n²) brute force again.
