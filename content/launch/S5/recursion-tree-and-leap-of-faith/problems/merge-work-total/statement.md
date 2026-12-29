A pile of **1** sheet costs **0** units. A pile of `n` sheets is split into `⌊n / 2⌋` and `⌈n / 2⌉` (7 gives 3 and 4), each is sorted the same way, and **merging** them costs `n`:

```text
work(1) = 0
work(n) = n + work(⌊n / 2⌋) + work(⌈n / 2⌉)     for n ≥ 2
```

For example, `work(5) = 5 + work(2) + work(3) = 5 + 2 + 5 = 12`.

**For each of `t` pile sizes `n`, print `work(n)`** (`0` for `n = 1`). `n` can be `10^17`, so you cannot visit every pile. Write:

- `workPair(m)` (in Python and C: `work_pair`), which returns **both** `work(m)` and `work(m + 1)` using one call `workPair(⌊m / 2⌋)`;
- `mergeWork(n)` (in Python and C: `merge_work`), which returns `work(n)`.

Answers can pass `5 · 10^18`: use a 64-bit number (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript).
