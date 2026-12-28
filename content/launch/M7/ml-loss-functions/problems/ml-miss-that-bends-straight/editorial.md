## Problem

**Find the mean of a loss that is a bowl near zero and a line far away, and its slope for every guess.**

```text
Input       Output
1           1.53125000
4           0.12500000 -0.25000000 0.50000000 0.25000000
2.5 1 7 4
2 3 4 3
1 1 2 1
```

The miss -2 is past its limit 1, so it costs 1 times (2 - 0.5) = 1.5 and pulls with slope -1. The miss 3 has limit 2 and costs 4. All four costs together are 6.125, and a fourth of it is 1.53125.

## Understand The Problem

- Each item is compared with its own limit.
- Both rules meet at the limit with the same height and the same slope, so there is no jump and no corner.
- The slope returned is that of the mean, not of one item's cost.

> **Note:** The limit says from which miss on you stop trusting the item. A small limit makes the loss almost a plain miss, a large one keeps it half the square.

## Coming Up With The Solution

### Example 1: one good and one strange race

Misses 1 and 20, both with limit 3. The first costs 0.5. The second costs 3 times (20 - 1.5) = 55.5, while half its square would be 200. The mean is 28, and the slopes are 1 / 2 = 0.5 and 3 / 2 = 1.5.

**Why this example?** The strange race pulls only three times as hard as the good one, not twenty times.

### Brute force

A loop with three branches, one for each piece of the curve. It is right, but it runs Python code for every item.

### Optimal

Work out the bowl and the line for the whole array, and let a mask keep the right one. For the slope no mask is needed: inside the limit it is the miss, outside it is plus or minus the limit, which is the miss held between two walls. Divide by `n`, because each cost is one part of a mean.

## Writing The Solution

Read the input, call `bending_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Writing the far slope as the sign of the miss. That works in every test where the limit is 1, and fails as soon as it is not.

**Small misses pull by their size, large ones by their limit.**
