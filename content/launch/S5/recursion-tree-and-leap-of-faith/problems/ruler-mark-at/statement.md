Harbans works in a carpentry shop in Ludhiana. He paints marks on long wooden scales, and every mark has a height. He builds the pattern of heights with one rule:

- `R(1)` is just `[1]`.
- `R(k)` is `R(k - 1)`, then one mark of height `k`, then `R(k - 1)` again.

So `R(2) = [1, 2, 1]`, `R(3) = [1, 2, 1, 3, 1, 2, 1]` and `R(4) = [1, 2, 1, 3, 1, 2, 1, 4, 1, 2, 1, 3, 1, 2, 1]`. The pattern `R(k)` has `2^k - 1` marks, and the tallest mark, `k`, is exactly in the middle, at position `2^(k - 1)`.

Customers ask about very long scales. You get `t` questions. Each question gives `k` and a position `p`, counted from 1. **Print the height of the mark at position `p` of `R(k)`.**

Write a recursive function `markAt(k, p)` (in Python and C: `mark_at`). The scale `R(60)` has more than `10^18` marks, so you cannot build it. Use the rule instead: the middle of `R(k)` is `k`, and every other position lies in one of the two copies of `R(k - 1)`.

`p` can be close to `2^60`: use a 64-bit number (`long long` in C++ and C, `long` in Java), and build `2^(k - 1)` in 64 bits too (`1LL << (k - 1)`, `1L << (k - 1)`).
