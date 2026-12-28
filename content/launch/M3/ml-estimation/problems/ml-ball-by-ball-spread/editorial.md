## Problem

**Repair a notebook that keeps count, mean and variance of readings it does not store, on a clock with huge readings.**

```text
Input                 Output
1                     2 12.00000000 4.00000000
2 6                   3 15.00000000 20.66666667
add 1 2 10.00 14.00   1 21.00000000 0.00000000
ask 1
add 2 1 21.00
join 1 2
ask 1
ask 2
```

Notebook 1 holds 10 and 14 with mean 12. Then 21 comes in, 9 away from that mean, and the variance jumps from 4 to 20.67.

## Understand The Problem

- A batch may have any size from one reading on.
- A joined notebook goes on living and changes on its own later.
- The variance divides by `n` here, so one reading gives 0.

> **Note:** The update for single readings is known as Welford's method.

## Coming Up With The Solution

### Example 1: two groups by hand

Group one is 1 and 3: mean 2, sum 2. Group two is 8: mean 8, sum 0. The gap is 6, so the merged sum is 2 + 0 + 36 · 2 · 1 / 3 = 26, and the mean is 2 + 6 · 1 / 3 = 4. Check: 9 + 1 + 16 = 26.

**Why this example?** One group has no spread of its own, so nearly the whole sum comes from the gap.

### Brute force

Store how often every reading was seen and start again for each report. That needs more room and time with every new reading.

### Optimal

Keep the sum of squared distances from the mean, not of the squares. A square near 10^16 already fills all digits of a float, and the seconds that matter are rounded away. When a group comes in, add its own sum and the part for the gap, then move the mean by its share. An empty group is skipped, which also covers the first batch.

## Writing The Solution

Make one `Spread`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) for a batch, O(1) for a join or a report and the extra space is O(1) for a notebook.

Common mistake: Joining two notebooks by the plain middle of their means. The larger one must pull harder.

**Keep small numbers small: measure from the mean before squaring.**
