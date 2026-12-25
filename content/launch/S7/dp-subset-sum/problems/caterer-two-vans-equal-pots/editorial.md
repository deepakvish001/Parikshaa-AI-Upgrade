## Problem

**Split the pots into two vans with pot counts differing by at most 1, so that the weights differ as little as possible.**

```text
Input      Output
4          6
10 1 2 3
```

The pots are 10, 1, 2 and 3 kg. Each van takes two. The pairs with 10 weigh 11, 12 or 13 against 5, 4 or 3, so the best difference is 6.

## Understand The Problem

- All pots must be loaded.
- With odd `n`, one van has exactly one pot more.
- You print only the difference.

> **Note:** One van always holds `n / 2` pots, rounded down. So we only need the totals of groups of that size.

## Coming Up With The Solution

### Example 1: a case where the count rule matters

Take pots 7, 6, 2 and 1, total 16. The groups of two weigh 13, 9, 8, 8, 7 and 3. The closest to 8 is 8 itself, from 7 + 1 or 6 + 2, so the difference is 0. With pots 20, 2, 2 and 2 the only two-pot totals are 22 and 4, a difference of 18, even though 20 against 6 would be closer without the rule.

**Why this example?** It shows that the usual closest split can be forbidden by the rule.

### Brute force

Try every group of `n / 2` pots. For 100 pots there are about 10^29 groups.

### Optimal

A plain yes or no for each total forgets how many pots were used. So keep one set of totals for each count `k` from 0 to `n / 2`. Start with total 0 for count 0. When a pot of `x` kg arrives, every total in set `k - 1` plus `x` joins set `k`. Go through `k` from large to small, so a pot is used once. At the end look at set `n / 2` and take the total `s` with the smallest `|S - 2s|`. A set can be stored as the bits of one big number, and then adding a pot is a single shift.

## Writing The Solution

Read the input, call `vanGap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:caterer-two-vans-equal-pots-run]]

The time complexity is O(n² · S), S is the total weight (much less with bit operations) and the extra space is O(n · S).

Common mistake: finding the closest split first and only then checking the counts.

**When the group size is fixed, the count becomes part of the state.**
