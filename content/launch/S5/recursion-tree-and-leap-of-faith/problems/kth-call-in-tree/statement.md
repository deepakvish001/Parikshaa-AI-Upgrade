Take this function:

```text
walk(n):
    if n >= 2:
        walk(n - 1)
        walk(n - 2)
```

`walk(0)` and `walk(1)` make no calls. For `n ≥ 2`, `walk(n - 2)` starts only after the whole `walk(n - 1)` finishes. Number the calls of `walk(4)` **in the order they start**:

```text
call:      1  2  3  4  5  6  7  8  9
argument:  4  3  2  1  0  1  2  1  0
```

So call 2 is `walk(3)` and call 7 is the second `walk(2)`.

**For each of `t` pairs `n`, `k`, print the argument of call number `k` of `walk(n)`.** `walk(85)` has more than `8 · 10^17` calls, so you cannot draw it.

Write a function `kthCall(n, k)` (in Python and C: `kth_call`). Let `size(m)` be the number of calls `walk(m)` makes, itself included: `size(0) = size(1) = 1` and `size(m) = 1 + size(m - 1) + size(m - 2)`. Compute these first. Then:

- call 1 is `walk(n)` itself;
- the next `size(n - 1)` calls belong to `walk(n - 1)`;
- the ones after belong to `walk(n - 2)`.

`k` can be as big as `size(85) = 840392281454979345`: use 64-bit integers for `k` and the sizes (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript).
