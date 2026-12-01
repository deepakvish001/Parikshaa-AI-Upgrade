**C++:**

- When you skip duplicates, put the bound first: `while (l < r && a[l] == a[l+1]) l++;`. `&&` stops at the first false part, so `a[l+1]` is read only when it is inside the array.
- Use `int` for indexes, not `size_t`. With `size_t r = a.size() - 1`, an empty vector gives a huge `r`. And `r--` from 0 wraps around to a huge number instead of -1. In the same way, `l - 1` with `size_t l = 0` underflows.
- Sums of 2 values up to 10^9 fit in `int` only just. Sums of 3 values, or larger values, need `long long`.

**Java:**

- Sort a primitive array: `Arrays.sort(int[])` or `Arrays.sort(long[])`. It is much faster than a boxed `ArrayList<Integer>`.
- For triplets, a `List<List<Integer>>` with millions of small lists is slow and uses a lot of memory. If you only need to print them, write them to a `StringBuilder`. To keep them, use an `int[][]`.
- Count pairs in a `long`. The number of pairs can be about n^2/2, which passes 2^31 - 1 once `n` is above 65536.

> **Note:** In both languages, check your loop on an empty array and on 1 element. The pointer loop must not run at all.
