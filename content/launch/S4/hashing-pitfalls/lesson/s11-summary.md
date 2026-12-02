- A hash table is O(1) on average and **O(n) per operation in the worst case**, when many keys share 1 bucket.
- **g++ (libstdc++)**: the hash of an integer is the integer itself, and the bucket count is a known prime (172933 for 85230 to 172933 keys on this machine). Multiples of that prime all land in bucket 0. Measured here: 85500 such keys, then 1000 lookups, about 420 ms plain and about 8 ms with splitmix64; 10^5 inserts alone, about 5 seconds.
- **Fix in C++:** `SafeHash` = splitmix64 of the key plus a seed read from the clock. Add `reserve(n)` for speed, but it is not a defence on its own. Or use `map`, or sort and scan.
- **Java `HashMap`** mixes the hash, uses a power-of-2 table and turns a crowded bucket into a tree (since Java 8), so it does not collapse to O(n). Its costs are boxing: memory and pointer chasing.
- **The Integer cache:** `Integer.valueOf` shares objects for −128 to 127 only. `==` on 2 `Integer` or `Long` objects compares references. Use `.equals` or compare `int` values.
- **Composite keys** must be 1 to 1: x · W + y with W bigger than any y, in 64 bits, with an offset for negatives; or text with a separator; or a pair hash in C++ or a `record` in Java. `x + y`, `x * 100 + y` and text without a separator collide.

**Revision card.** Front: what are the 3 hashing traps in contests, and their fixes? Back: anti-hash tests on the g++ default hash (use splitmix64 with a clock seed, or `map`, or sort); `==` on Java `Integer` beyond 127 (use `.equals` or `int`); composite keys that collide (x · W + y in 64 bits with W bigger than y, or a separator).
