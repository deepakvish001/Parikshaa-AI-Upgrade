## Problem

**For each gift mark, find the first bill at which the total sales reach it.**

```text
Input       Output
3 3         2 2 -1
50 20 80
60 70 151
```

The totals after the bills are 50, 70, 150. Mark 60 and mark 70 give bill 2. Mark 151 is above 150, so it gives -1.

## Understand The Problem

- The total counts from the first bill, not from the last gift.
- Reaching the mark exactly is enough.
- Totals go far beyond the range of `int`.

> **Note:** Positive amounts make the totals rise strictly. That is what allows the search.

## Coming Up With The Solution

### Example 1: a small day with one large bill

Bills `4 1 9 2` give totals `4 5 14 16`. Mark 5 gives bill 2. Mark 6 gives bill 3. Mark 17 gives -1.

**Why this example?** It shows the exact hit, the value just above it, and the mark that is never reached.

### Brute force

Walk from the first bill for every gift. 30000 gifts times 40000 bills is over a billion additions, so it times out. It still earns partial score on small tests.

### Optimal

Compute `total[i]` once. For a mark `t`, search the positions 1 to n+1 for the first total that is at least `t`. Position n+1 means no bill is enough.

## Writing The Solution

Read the input, call `giftBills`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kirana-gift-bill-numbers-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: storing totals in `int`. Three bills of a billion already overflow it.

**Many "first time the total reaches" questions are one array plus binary search.**
