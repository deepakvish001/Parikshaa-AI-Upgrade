At the board exam evaluation centre in Lucknow, the answer sheets come in **bundles**. Mrs. Bhatnagar, the head examiner, has one rule for a bundle of `n` sheets, and every examiner follows it too:

- The examiner who gets the bundle spends **`n` minutes** on it: she checks that every sheet is there and in roll-number order.
- Then she splits it into **three smaller bundles** and hands them to three new examiners: one bundle of `⌊n / 2⌋` sheets, one of `⌊n / 3⌋` and one of `⌊n / 6⌋` (`⌊ ⌋` rounds down). If `n` is not a multiple of 6, a few sheets are left over; she marks those herself, and that takes no extra time.
- A bundle of `0` sheets is empty: it costs nothing and is not split.

So the total work for a bundle of `n` sheets is

```text
work(0) = 0
work(n) = n + work(⌊n / 2⌋) + work(⌊n / 3⌋) + work(⌊n / 6⌋)     for n ≥ 1
```

For example, `work(1) = 1`, `work(2) = 2 + work(1) = 3`, `work(3) = 3 + work(1) + work(1) = 5`, and `work(6) = 6 + work(3) + work(2) + work(1) = 6 + 5 + 3 + 1 = 15`.

You get `t` bundle sizes. **For each `n`, print `work(n)`, the total minutes of all examiners together.**

Write a recursive function `work(n)` (in every language, including Python and C: `work`).

The bundles can be huge: `n` up to `10^15`. The tree of examiners then has about `3 · 10^15` people, so you cannot visit them one by one. But very many of them get bundles of the **same size**, and the same size always gives the same answer: remember each answer the first time you compute it. The answers can reach about `3.4 · 10^16`, so use 64-bit integers (`BigInt` for the answers in JavaScript). The recursion is at most about 50 calls deep.
