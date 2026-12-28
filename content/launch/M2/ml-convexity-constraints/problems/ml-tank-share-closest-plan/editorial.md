## Problem

**For each day find the shares that are not negative, add up to the tank and are closest to the plan.**

```text
Input             Output
1                 4.000000000 0.000000000 2.000000000
2 3               1.500000000 0.000000000 0.500000000
6.00 2.00
5.00 1.00 3.00
4.00 -1.00 3.00
```

On day 2 the level is 2.5: the plans 4 and 3 stand 1.5 and 0.5 above it, which adds up to the 2 litres, and -1 is below it.

## Understand The Problem

- A tank bigger than the plan is allowed: then the level is negative and everyone gets more.
- Negative plans are normal, and such a field can still get water.
- The shares keep the order of the fields.

> **Note:** The same step is used to keep a row of probabilities valid during training, with a budget of 1.

## Coming Up With The Solution

### Example 1: one small day

Plan 6, 1, 4 and budget 5. Falling order is 6, 4, 1 with running sums 6, 10, 11. The values are (6 - 5) / 1 = 1, (10 - 5) / 2 = 2.5 and (11 - 5) / 3 = 2. The largest is 2.5, so the shares are 3.5, 0 and 1.5, and they add up to 5.

**Why this example?** The right value sits in the middle, so neither the first nor the last `k` works by habit.

### Brute force

Halve the range of possible levels about 200 times and add up the row each time. It is right, but it does far more work than needed. Trying each `k` with a fresh sum costs 2.5 billion steps on a row of 50,000.

### Optimal

If two fields both get water, moving a little from one to the other must not help, so both are off by the same amount. Hence each share is `plan - level`, cut at 0. For any `k`, the top `k` plans give at most the budget above the true level, so (their sum minus budget) / `k` is never above the true level. For the real number of watered fields it is equal. So the level is the largest of the `k` values, read from a sorted row and its running sum.

## Writing The Solution

Read the input, call `share_tank`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · d · log d) and the extra space is O(m · d).

Common mistake: Taking the same amount from all fields once and cutting negatives to 0. The cut adds water, so the sum is too big.

**One level per day decides which fields get water and how much.**
