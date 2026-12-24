## Problem

**Accept shows that keep the cleaning gap and earn the most.**

```text
Input   Output
4 1     14
1 3 5
3 5 6
4 6 5
7 9 4
```

With a gap of 1 the shows 1-3, 4-6 and 7-9 fit together and pay 14.

## Understand The Problem

- A show is taken fully or not at all.
- The next start must be at least `end + g`.
- Requests come in no special order.

> **Note:** The order of the input means nothing. The order of end times does.

## Coming Up With The Solution

### Example 1: one long show against two short ones

Shows 0-10 pays 8, 0-4 pays 5 and 6-10 pays 5, with a gap of 2. The two short shows fit, because 4 + 2 = 6, and pay 10, so they win.

**Why this example?** The exact fit at minute 6 checks that the gap is read correctly.

### Brute force

Try every set of requests. With 30000 requests this is impossible.

### Optimal

Sort by end time. Let `best[i]` be the most from the first `i` shows. Show `i` is skipped, giving `best[i]`, or taken, giving its fee plus `best[j]`, where `j` counts the earlier shows ending by `start − g`. Because ends are sorted, binary search finds `j`. Keep the larger value.

## Writing The Solution

Read the input, call `bestFees`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hall-bookings-with-cleaning-ga-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: taking shows greedily by end time. That counts shows, not money.

**With weights on intervals, sort by end and look back with binary search.**
