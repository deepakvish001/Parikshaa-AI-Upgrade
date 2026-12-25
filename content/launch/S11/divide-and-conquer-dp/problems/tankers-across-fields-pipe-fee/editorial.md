## Problem

**Share at most W tankers so that earnings minus pipe fees is largest.**

```text
Input     Output
2 4       10
3 1 2 5
1 1 3 2
```

Both fields are used with two tankers each: 7 from the first and 3 from the second, 10 in all.

## Understand The Problem

- Each field earns in blocks whose rates never rise.
- The fee is paid only if the field gets water.
- Some tankers may be left unused.

> **Note:** Without fees a greedy by rate would work. The fee makes it a knapsack.

## Coming Up With The Solution

### Example 1: a single field

A field earns 4, 4, 1 with fee 3. Giving 1, 2, 3 tankers nets 1, 5, 6, and giving none nets 0. The step from 0 to 1 is smaller than the step from 1 to 2, so the curve with 0 is not concave.

**Why this example?** It shows exactly where concavity breaks.

### Brute force

For each field and total try every number of tankers: O(m W²), about 500 million steps.

### Optimal

Keep a row of best totals. A new field either gets nothing (copy the old row) or d ≥ 1 tankers, gaining a concave value of d, limited to the field's size. For a concave gain, the best old total y for x never moves left as x grows. So solve the middle x, then both halves with a narrower range of y.

## Writing The Solution

Read the input, call `bestEarning`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tankers-across-fields-pipe-fee-run]]

The time complexity is O(m · W log W) and the extra space is O(W).

Common mistake: putting "nothing" inside the concave search.

**A fixed cost breaks concavity at zero, so handle zero separately.**
