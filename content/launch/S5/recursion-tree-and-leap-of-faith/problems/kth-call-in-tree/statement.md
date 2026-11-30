In the school computer lab, Meera ma'am writes a tiny recursive function on the board:

```text
walk(n):
    if n >= 2:
        walk(n - 1)
        walk(n - 2)
```

`walk(0)` and `walk(1)` make no calls. For `n ≥ 2`, `walk(n)` first calls `walk(n - 1)`, and only when that whole call has finished, it calls `walk(n - 2)`.

Then she draws the call tree of `walk(4)` and numbers the calls **in the order they start**, the root first:

```text
call:      1  2  3  4  5  6  7  8  9
argument:  4  3  2  1  0  1  2  1  0
```

So call 1 is `walk(4)` itself, call 2 is `walk(3)`, call 5 is a `walk(0)` and call 7 is the second `walk(2)`.

"Now the tree of `walk(85)`," she says, "and tell me the argument of call number 600000000000000000." Nobody can draw that tree: it has more than `8 · 10^17` calls.

You get `t` questions. **For each pair `n`, `k`, print the argument of call number `k` in the call tree of `walk(n)`.**

Write a function `kthCall(n, k)` (in Python and C: `kth_call`). Let `size(m)` be the number of calls `walk(m)` makes, itself included: `size(0) = size(1) = 1` and `size(m) = 1 + size(m - 1) + size(m - 2)`. Compute these sizes first. Then the answer can be found without making the calls:

- call 1 is `walk(n)` itself;
- the next `size(n - 1)` calls are the calls of `walk(n - 1)`;
- the calls after those are the calls of `walk(n - 2)`.

`k` can be as big as `size(85) = 840392281454979345`. Use 64-bit integers for `k` and for the sizes (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript).
