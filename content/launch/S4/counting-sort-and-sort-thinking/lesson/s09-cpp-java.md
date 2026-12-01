**C++:**

- `vector<int> cnt(K, 0)` makes the count array. For K up to about 10^7 that is fine: 40 MB of `int`. A local `int cnt[10000000];` inside `main` can overflow the stack, so use a `vector` or a global array.
- `pair<int,int>` compares by `first`, then by `second`. So `sort` on a `vector<pair<int,int>>` gives ties by the smaller index for free, and `for (auto [v, i] : p)` reads both parts.
- `sort` is not stable. With the index as the second part, though, every pair is different, so the order is fixed anyway. To sort records by a small key and keep ties in input order, use `stable_sort` or a stable counting sort.
- Sums of values up to 10^9 over 2 · 10^5 items pass 2^31 - 1. Use `long long` for totals.

**Java:**

- `new int[K]` is already filled with 0.
- `Arrays.sort(int[])` and `Arrays.sort(long[])` are fast primitive sorts. Sorting an `Integer[]` or an `int[][]` with a comparator works too, but it goes through objects, so it is slower; for n around 10^6 the difference shows.
- `Arrays.sort` on objects is stable. On primitives, stability cannot matter: 2 equal `int` values cannot be told apart.
- The `long` trick: `(long) v * n + i` sorts by value, then by index, in 1 primitive sort. Put the cast first, and use it only for values that are 0 or more; shift negative values by the minimum first.
- Build a big output in a `StringBuilder` and print it once.

**Both:** the size of the count array is the **range** of the values, not n. Values from L to R need R - L + 1 cells and the index `v - L`.

> **Note:** Counting sort does not need the values to be distinct, and it does not compare them, so a comparator is never involved. If the key is a character, `c - 'a'` gives an index from 0 to 25.
