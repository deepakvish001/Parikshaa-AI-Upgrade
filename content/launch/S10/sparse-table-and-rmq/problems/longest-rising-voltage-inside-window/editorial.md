## Problem

**For each shift, find the longest strictly rising stretch of readings inside it.**

```text
Input             Output
8 4               3
2 5 7 3 4 6 9 1   3
1 3               3
2 6               4
4 6
1 8
```

In the shift 2 to 6 the readings are 5, 7, 3, 4, 6, and the best climb is 3, 4, 6.

## Understand The Problem

- A climb needs each reading to be higher than the last one.
- Only the part of a climb inside the shift counts.

> **Note:** The stored climb length may reach back before the shift starts.

## Coming Up With The Solution

### Example 1: a shift that starts in the middle of a climb

Take 1, 2, 3, 4, 2, 5 and the shift 3 to 6. The first part is 3, 4, so 2 hours. After it, the stored lengths are 1 and 2. The answer is 2.

**Why this example?** A plain maximum of the stored lengths would say 4, which starts outside the shift.

### Brute force

Walk through each shift. With 40000 shifts of 40000 hours this is 1.6 billion steps.

### Optimal

Let `up[i]` be the length of the climb ending at hour `i`. Let `last[i]` be the last hour of the climb that holds `i`. The first climb of the shift runs from `l` to `min(last[l], r)`, so its length is known. Every later climb starts after `l`, so its `up` values are correct inside the shift. Take the maximum of `up` over the remaining hours with a sparse table, and compare it with the first part.

## Writing The Solution

Read the input, call `longestClimb`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-rising-voltage-inside-run]]

The time complexity is O(n log n + q) and the extra space is O(n log n).

Common mistake: taking the range maximum of `up` over the whole shift.

**In a range, only the run touching the left end is cut.**
