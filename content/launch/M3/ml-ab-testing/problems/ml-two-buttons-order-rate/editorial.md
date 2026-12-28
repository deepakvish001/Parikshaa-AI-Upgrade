## Problem

**Decide how surprising the gap between two order shares is if the button's colour changes nothing.**

```text
Input           Output
2               2.309401077 0.020921335
40 200 60 200   -2.365249584 0.018017924
18 60 4 40
```

The shares are 0.2 and 0.3, the common rate is 0.25 and the standard error is 0.0433. The gap of 0.1 is 2.31 such steps, and luck goes that far 2.1 percent of the time.

## Understand The Problem

- `z` is B minus A, so its sign names the group with more orders.
- The common rate is a share of people, not the mean of two shares.
- With `se` equal to 0 both groups are the same, so nothing is surprising.

> **Note:** The bell curve is a good picture only when each group has a fair number of orders and of non-orders. With five people it is a rough guess.

## Coming Up With The Solution

### Example 1: two menu photos

Photo A: 5 of 50 ordered. Photo B: 15 of 50. The common rate is 20 / 100 = 0.2. The standard error is the root of 0.16 times 0.04, which is 0.08. The gap is 0.2, so z = 2.5.

**Why this example?** The numbers are round, so you can check every step by hand and see where the common rate enters.

### Brute force

The formula costs a few steps for each case, so there is nothing to speed up. The brute clears the fractions and works with whole numbers, a second road to the same z.

### Optimal

Suppose there is no difference. Then the two groups are one crowd split by chance: join them to estimate its rate, and get the standard error of a gap between two parts of these sizes. If the rate is 0 or 1, stop. Otherwise divide the gap by it and read both tails.

## Writing The Solution

Read the input, call `compare_rates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) a case and the extra space is O(1).

Common mistake: Averaging the two shares. With 900 of 9000 and 30 of 60 the mean is 0.3, but the crowd's rate is only 0.103.

**The p-value lives in a world without a difference, so its spread must come from that world too.**
