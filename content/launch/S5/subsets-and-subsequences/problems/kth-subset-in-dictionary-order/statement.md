All non-empty sets of the numbers 1 to `n` are written as increasing lists, one per line, in **dictionary order** (a list that starts another comes first). For `n = 3`:

```text
line 1: 1
line 2: 1 2
line 3: 1 2 3
line 4: 1 3
line 5: 2
line 6: 2 3
line 7: 3
```

There are `2^n - 1` lines. **For each of `t` questions `n k`, print the list on line `k`.**

Write a recursive function `kthList(lo, n, k, out)` (in Python and C: `kth_list`) that finds the `k`-th list made of `lo..n` without writing them:

- lists starting with `j` are `[j]`, then `j` followed by any list of `j+1..n`: `2^(n - j)` of them;
- skip whole blocks until `k` falls in the block of some `j`;
- there `[j]` comes first; otherwise take `j` and then list `k - 1` of `j+1..n`.

`k` can be `2^60 - 1`: use 64-bit integers for `k` and block sizes (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript), and shift a 64-bit one: `1LL << (n - j)`.
