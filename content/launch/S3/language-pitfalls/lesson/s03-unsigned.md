In C++, `v.size()` returns `size_t`, an **unsigned** type: it has no negative values, and below 0 it wraps to the top. On an empty vector, `v.size() - 1` is 18446744073709551615 on our 64-bit machine, not -1. So `for (int i = 0; i < v.size() - 1; i++)` on an empty `v` runs far past the end and crashes.

Mixing signed and unsigned in 1 comparison is the 2nd trap. The `int` is turned into unsigned first, so -1 becomes huge:

```text
C++ (GCC 13, 64-bit; defined, but surprising):
v.size() - 1 on an empty vector: 18446744073709551615
-1 < v.size() on an empty vector: 0
-1 < w.size() with 3 elements: 0
```

`-Wall` warns: "comparison of integer expressions of different signedness". Treat it as an error.

The fix: copy the size into a signed `int`, `int n = (int) v.size();`, and write `i + 1 < n` instead of `i < n - 1`. Java has no unsigned sizes: `size()` and `length` are `int`, so `n - 1` is -1 there.
