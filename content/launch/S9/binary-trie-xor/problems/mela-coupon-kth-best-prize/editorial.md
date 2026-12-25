## Problem

**For each visitor, find the prize at position k when all coupon prizes are listed from the largest.**

```text
Input     Output
4 2       7
5 1 7 1   3
2 1
2 3
```

The prizes for lucky number 2 are 7, 5, 3 and 3 from the top. Position 1 is 7 and position 3 is 3.

## Understand The Problem

- Every coupon gives its own prize, even if another has the same number.
- `k = 1` asks for the best prize, `k = n` for the worst.
- Visitors do not change the box.

> **Note:** The prizes are never built as a list; the tree only counts them.

## Coming Up With The Solution

### Example 1: three bit coupons and the second place

The coupons are 4, 5 and 1, the lucky number is 1 and `k` is 2. A top prize bit of 1 needs a coupon starting with 1: there are two, 4 and 5, so go there. Next bit: a 1 needs coupons with middle bit 1, and there are none, so the bit is 0. Last bit: coupon 4 gives 1 and only one coupon is there, fewer than 2, so skip it and take coupon 5. The prize is 4.

**Why this example?** It shows both moves: entering the high side and skipping it.

### Brute force

List all prizes and sort them for each visitor. That is about 13 billion comparisons at the limits.

### Optimal

Bits are compared from the top, so all prizes with a 1 at the current bit come before those with a 0. In a trie of the coupons, the child opposite to the bit of `x` holds exactly the prizes with a 1. If it holds at least `k`, the answer is inside. Else those prizes all come earlier: subtract their number from `k` and take the other child. After 30 bits the prize is known.

## Writing The Solution

Read the input, call `kthPrizes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-coupon-kth-best-prize-run]]

The time complexity is O(30 (n + q)) and the extra space is O(30 n).

Common mistake: counting distinct numbers instead of coupons, which shifts every later position.

**Counts in a trie turn a greedy walk for the best into a walk for any rank.**
