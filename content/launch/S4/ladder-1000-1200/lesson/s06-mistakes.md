These are the mistakes we saw most often across S4. Each one is 1 missing check, and each one costs a full WA or TLE.

1. **Overflow.** A sum of 2 · 10^5 values up to 10^9 reaches 2 · 10^14, far past 2^31 - 1. Keep sums and products in `long long` (C++) or `long` (Java). In modular code, reduce after every step, so that each product stays below about 10^18.
2. **The cast in the wrong place.** `(long) (a * b)` multiplies 2 `int` values first and overflows before the cast. Write `(long) a * b`: the cast goes on a factor.
3. **`1 << 40`.** The 1 is an `int`, so the shift is 32-bit. In C++ it is undefined, and Java quietly gives 256. Write `1LL << 40` or `1L << 40`.
4. **Off-by-one in a window, a prefix or a binary search.** The total of l to r is `pre[r + 1] - pre[l]` with `pre[0] = 0`. A window from l to r has length `r - l + 1`. The S4 binary search template is `lo <= hi` with `mid = lo + (hi - lo) / 2` and an answer variable. Test with n = 1 and with a window as long as the array.
5. **The side effect of `map[key]`.** In C++, `m[key]` inserts the key with 0 when it is missing. A lookup in a loop then grows the map and changes `size()`. Use `m.find(key)` or `m.count(key)` to only look.
6. **A comparator with `<=`.** `sort` needs a strict rule. With `<=`, an element is "less than" itself, and `std::sort` can read past the end and crash. Use `<`, and break ties with a second key.
7. **The `unordered_map` hack.** The default hash of an integer is the integer itself, so a hack test can put every key in 1 bucket, and each lookup becomes O(n). Add a random hash (splitmix64 with a salt), or use `map`, or sort.
8. **`Arrays.sort(int[])` and the anti-quicksort test.** On `int[]` and `long[]` Java uses a quicksort. On Java 8 and 11, still common on judges, a hack test can push it to O(n^2). Shuffle the array first, or sort an `Integer[]` or a `List`, which use a merge sort.
9. **`Integer ==`.** For 2 `Integer` objects, `==` compares references. It is true only from -128 to 127, so `1000 == 1000` can be false. Use `equals()`, or `int` values.
10. **`HashMap` boxing.** `HashMap<Integer, Integer>` turns every key and value into an object. It is many times slower than an array, and `map.get(key)` gives `null` for a missing key, which throws when unboxed into `int`. Use an `int[]` when values are small, and `getOrDefault` or `merge` otherwise.
