## Problem

**Find the minute of the k-th arriving sack and the porter who brings it.**

```text
Input    Output
2 5      9 2
2 2 5
3 10 0
```

The arrivals in order are 2, 3, 4, 6, 9 minutes. The fifth one, at minute 9, is from porter 2.

## Understand The Problem

- `a`, `s` and `r` belong to one porter each.
- The tea break comes only after `s` sacks, so the sack number `s` arrives before the tea.
- `k` can be a billion, so the sacks cannot be produced one by one.

> **Note:** Arrivals of the same minute are ordered by porter number.

## Coming Up With The Solution

### Example 1: two porters, one with tea

Porter 1 has `a = 2`, `s = 2`, `r = 3`, so he arrives at 2, 4, 9, 11. Porter 2 has `a = 4` and no tea, so 4, 8, 12. For `k = 4`, by minute 4 there are 3 sacks and by minute 8 there are 4. So the minute is 8 and the porter is 2.

**Why this example?** It shows the tea gap and a shared minute.

### Brute force

Write down every porter's arrivals and sort them. That needs billions of entries at the real limits.

### Optimal

One porter repeats a cycle of `s*a + r` minutes and brings `s` sacks in each. By minute `T` he has brought `(T / cycle) * s` plus `min(s, rest / a)`, where `rest` is the remainder. The sum over porters never falls as `T` grows, so binary search the first `T` whose sum reaches `k`. All sacks before that minute number `count(T-1)`. So we need the porter number `k - count(T-1)` among those who arrive exactly at `T`, taken in porter order. Stop adding once the sum reaches `k`, so it stays small.

## Writing The Solution

Read the input, call `kthSack`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tea-break-kth-sack-arrival-run]]

The time complexity is O(n log T) and the extra space is O(n).

Common mistake: leaving out the `min` with `s`. Then a porter seems to carry sacks while he drinks tea.

**When you cannot list events, count them up to a time and search the time.**
