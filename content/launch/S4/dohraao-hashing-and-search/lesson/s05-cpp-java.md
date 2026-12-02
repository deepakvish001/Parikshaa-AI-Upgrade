These traps come back in every chapter of both modules. The program below shows the safe form of 3 of them in each language.

**C++:**

- **`unordered_map` can be attacked.** Its default hash for an integer is the integer itself. A test can plant keys that all fall into 1 bucket, and every lookup turns O(n): 10^5 inserts become about 10^10 steps. Use a hash with a seed picked at run time, such as splitmix64 (`SafeHash` below), or use `map`, or sort and scan.
- **`lower_bound` gives an iterator, not an index.** The index is `it - v.begin()`. If no value is big enough, `it` is `v.end()`, and reading `*it` is undefined behaviour. Check `it == v.end()` first. `upper_bound` gives the first value greater than x, so the last copy of x is 1 before it.
- **`mid` can overflow.** With `lo = 2000000000` and `hi = 2100000000` in `int`, `lo + hi` is 4100000000, more than 2147483647. Always write `mid = lo + (hi - lo) / 2`, and use `long long` when the range of the answer passes 2^31.
- **`cnt[x]` inserts.** Reading a missing key with `[]` adds it with count 0. Use `find` or `count` to ask without changing the map.

**Java:**

- **`HashMap<Integer, Integer>` boxes.** Every key and count is an object, so it is several times slower than an array and uses much more memory. With n up to 2·10^5 it is fine; with values up to 10^5, an `int[]` of counts is better. Compare 2 `Integer` values with `equals`, never `==`, which fails above 127.
- **`Arrays.binarySearch` on duplicates returns any one of them.** For `{10, 20, 20, 20, 30}` and 20 it may give 1, 2 or 3, and for a missing value it gives a negative number. For the first or the last copy, write the template yourself.
- **`Arrays.sort(int[])` can be made slow.** It is a quicksort, and a planted order makes it O(n²). Shuffle the array first, or sort objects (`Integer[]` or a `List`), which use a merge sort that is always O(n log n).
- **`int` overflow is silent.** `lo + hi` wraps to a negative number with no error. The same safe `mid` applies.

> **Note:** All 4 binary search traps go away if you never call the library search and always write the template: closed `lo..hi`, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, and an answer variable.
