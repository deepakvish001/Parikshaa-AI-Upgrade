The ideas are the same in both languages. The traps are not.

| topic | C++ | Java |
|---|---|---|
| default hash of an integer key | the number itself | the number, mixed (`h ^ (h >>> 16)`); `Long` folds its 2 halves |
| bucket count | a prime from a fixed list | a power of 2 |
| a crowded bucket | a list: O(n) per lookup | a tree after more than 8 keys: O(log n) |
| the safe hash | `SafeHash` with splitmix64 and a clock seed | usually not needed |
| a pair as a key | no `std::hash<pair>`: pack into `long long` or write a hash | a `record`, or pack into a `long` |
| cost of a key | a plain number | a boxed object: more memory, more pointers |
| comparing 2 counts | `==` on `int` is fine | `==` on `Integer` compares objects: use `.equals` or `int` |

**C++.** Put `SafeHash` into your template once and use it for every `unordered_map` and `unordered_set` with integer keys. Call `reserve` when you know n. `m[x]` inserts a missing key with 0, so to only ask, use `m.count(x)` or `m.find(x)`. Keep counts that can pass 2^31 − 1 in `long long`.

**Java.** `HashMap` is safe from anti-hash tests for `Integer`, `Long` and `String` keys, thanks to the tree buckets. Its weak spots are boxing and `==`. Read a count into an `int` before you compare it. For large inputs, sort a `long[]` and scan instead of building a map; sorting a primitive array also avoids millions of small objects. If you sort an `int[]` or `long[]` that a test may have planned against (a quicksort trap from an earlier chapter), shuffle it first.

**Both.** A composite key must be 1 to 1 and must fit its type: multiply in 64 bits, and use an offset for negative values.
