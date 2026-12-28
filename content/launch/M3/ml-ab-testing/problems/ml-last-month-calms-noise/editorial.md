## Problem

**Remove from this month's spending what the old numbers already explain, then compare the groups.**

```text
Input    Output
1        0.400000000 0.541602560 0.964800000
5 1
0 2 1
1 5 2
0 6 3
1 7 4
1 12 6
```

The weight is 18 / 10 = 1.8. New page customers already had 2 more last month, and 1.8 · 2 = 3.6 of the raw gap of 4 comes from that. Only 0.4 is left.

## Understand The Problem

- Only data from before the draw may be used. Anything later can carry the effect itself.
- One set of weights serves both groups.
- The cut can be negative when the groups have very different sizes.

> **Note:** A cut of 0.5 is worth as much as twice the customers, for free.

## Coming Up With The Solution

### Example 1: four customers

Old page: last month 2 and 4, now 5 and 9. New page: last month 3 and 5, now 10 and 12. From the group means the old distances are -1, 1, -1, 1 and the new ones -2, 2, -1, 1. The products add up to 6, the squares to 4, so the weight is 1.5. The gap is 11 - 7 - 1.5 · (4 - 3) = 2.5.

**Why this example?** Each group has its own slope, 2 and 1, and the shared weight lies between them.

### Brute force

Write the K normal equations with fractions and eliminate. It is right, but plain Python fractions are slow for thousands of customers.

### Optimal

The distance to the own group's mean stays the same if every column is first measured from its group mean. Then the weights are one least squares problem without a constant. `lstsq` gives a column of zeros the weight 0. Compute the calmed values with the overall means, and read off means and variances.

## Writing The Solution

Read the input, call `calmer_gap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n K^2) and the extra space is O(n K).

Common mistake: Finding the weights from distances to the overall mean. The page's own effect then looks like something the old numbers explain.

**Explain what you knew before, and test only the rest.**
