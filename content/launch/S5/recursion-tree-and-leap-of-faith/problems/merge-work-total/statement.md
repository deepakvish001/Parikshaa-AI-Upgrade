After the semester exams, the exam cell of a big college has to put the answer sheets in roll-number order. Mr. Raghavan, the head of the cell, uses one fixed method for a pile of `n` sheets:

- a pile of **1** sheet is already sorted, and costs **0** units of work;
- a bigger pile is split into two piles of `⌊n / 2⌋` and `⌈n / 2⌉` sheets (for 7 sheets: 3 and 4), each pile is sorted by the same method, and then the two sorted piles are **merged** into one;
- merging into a pile of `n` sheets costs `n` units: every sheet is picked up once.

So the work for `n` sheets is

```text
work(1) = 0
work(n) = n + work(⌊n / 2⌋) + work(⌈n / 2⌉)     for n ≥ 2
```

For example, `work(5) = 5 + work(2) + work(3) = 5 + 2 + 5 = 12`.

You get `t` pile sizes. **For each `n`, print `work(n)`.** For `n = 1` the answer is `0`.

`n` can be as big as `10^17` (the cell keeps the sheets of every exam ever written), so you cannot visit every pile. Write two functions:

- `workPair(m)` (in Python and C: `work_pair`) returns **both** `work(m)` and `work(m + 1)`, using one call `workPair(⌊m / 2⌋)`;
- `mergeWork(n)` (in Python and C: `merge_work`) returns `work(n)`.

The answers can pass `5 · 10^18`: use a 64-bit number (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript).
