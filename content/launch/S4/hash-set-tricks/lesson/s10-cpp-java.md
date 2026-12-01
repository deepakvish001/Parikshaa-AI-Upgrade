**C++:**

- `unordered_set<long long> s; s.reserve(2 * n);` sets aside the buckets once, so the set does not rehash again and again.
- `s.insert(x).second` tells you whether x was new. `s.count(x)` only looks.
- A pair key: pack it, `(long long)x * M + y`, or use `set<pair<int,int>>` in O(log n). `unordered_set<pair<int,int>>` needs your own hash before it compiles.
- Floor division for buckets: `x >= 0 ? x / w : -((-x + w - 1) / w)`. Plain `/` rounds toward 0.
- `std::gcd` and `llabs` work on `long long`. Never name your own function `gcd`.

**Java:**

- `HashSet<Long>` needs `long` keys. An `int` expression is boxed to an `Integer`, and an `Integer` never equals a `Long`, so `contains` quietly says `false`. Write `(long) x * M + y`.
- `record Point(int x, int y)` gives `equals` and `hashCode`. A plain class needs both written by hand.
- `s.add(x)` returns `true` when x was new. `Math.floorDiv(x, w)` gives the floor, also for negative x. `Math.abs` before a gcd.
- A boxed `HashSet` handles about 2·10^5 values in time. For small values, a `boolean[]` is much faster.

**Both:** a hash set has no fixed order, and C++ and Java iterate in different orders. Never print in set order when the order matters. Print in input order, or sort first, as worked examples 2 and 4 do.

> **Note:** The packed key and the record solve the same problem. The packed key is faster and uses less memory; the record is easier to read and harder to get wrong.
