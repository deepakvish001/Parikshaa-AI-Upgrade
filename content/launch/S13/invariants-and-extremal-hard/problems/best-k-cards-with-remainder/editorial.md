## Problem

**Choose exactly `k` cards with the largest sum that leaves the remainder `r` on division by `M`.**

```text
Input          Output
6 3 5 2        22
4 10 7 1 9 6
```

10 + 9 + 7 = 26 leaves 1. Changing 10 to 6 gives 22, which leaves 2. No sum between them works.

## Understand The Problem

- Exactly `k` cards are taken, not more and not fewer.
- The remainder is from 0 to M - 1, also for a negative sum.
- `IMPOSSIBLE` is printed when no hand works.

> **Note:** In many languages `%` of a negative number is negative.

## Coming Up With The Solution

### Example 1: two swaps instead of one

Take cards 50, 45, 40, 36, 31, 2 with k = 3, M = 5 and r = 2. The top hand 135 leaves 0. One swap can bring 36 or 31 and leaves 1, or bring the 2 and leaves 2 with the sum 97. Two swaps bring 36 and 31 for 45 and 40: the sum 117 leaves 2. So two swaps win.

**Why this example?** It shows that small swaps add up and beat one large swap.

### Brute force

Try all hands. For 60 cards and k = 30 there are about 10^17.

### Optimal

Pair the cards that leave the top hand with those that enter: each swap loses 0 or more. Suppose there are `M` or more swaps. Write the remainder of the change after 0, 1, ..., M swaps: two of these values agree, so the swaps between them change the sum by a multiple of `M`. Undo them: the remainder stays and the sum does not get smaller. So fewer than `M` swaps are enough. Per remainder keep the `M - 1` smallest cards inside and the `M - 1` largest outside, fill a table by count and remainder for each side, and join them.

## Writing The Solution

Read the input, call `bestTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-k-cards-with-remainder-run]]

The time complexity is O(n log n + M^4) and the extra space is O(n + M^2).

Common mistake: keeping one card per remainder. The same remainder may be needed again and again.

**An optimum sits close to the greedy answer when a run of changes can cancel itself.**
