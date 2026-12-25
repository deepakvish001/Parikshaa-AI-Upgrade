## Problem

**Add d to at most one stretch of days, then find the longest strictly increasing choice of days.**

```text
Input       Output
5 10        5
4 6 1 2 9
```

With 10 added to days 3, 4 and 5 the sales are 4, 6, 11, 12, 19, so all 5 days are picked.

## Understand The Problem

- The stretch is unbroken; the picked days need not be.
- Days inside the stretch that are not picked do not matter.
- `d` may be negative, which can help by lowering early days.

> **Note:** Only the picked days tell the story: some before the stretch, some inside, some after.

## Coming Up With The Solution

### Example 1: lowering a tall start

Sales 9, 10, 3 with `d = -8`. Lower days 1 and 2: 1, 2, 3. All three rise, and the third day is after the stretch.

**Why this example?** It shows that the best stretch can be at the start and that the values it leaves behind change.

### Brute force

Try all stretches and find the longest chain each time. That is about 3 billion stretches at 80000 days.

### Optimal

For every day keep three lengths: picked before the stretch, inside it, after it. Inside, the day's value is a+d. Before follows before. Inside follows before or inside. After follows inside or after. Each needs the best length among earlier days with a smaller value, so keep one prefix-maximum Fenwick tree per part, keyed by the value the day had there. Compute all three first, then store them.

## Writing The Solution

Read the input, call `longestRise`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rising-circulation-one-bonus-s-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: storing an inside day under its old value, or storing before reading so that a day follows itself.

**One optional block in a chain is three states: before, inside, after.**
