## Problem

**For the first `d` readings, with every `d`, measure how much nearer the nearest day is than the farthest, and how wide a box must be to hold a share of the days.**

```text
Input          Output
2              7.000000 0.250000
3 1 2 0.2500   1.000000 0.500000
0.100 0.600    -1.000000 1.000000
0.400 0.300
0.800 0.600
0.000 0.000
2 1 1 1.0000
0.500
0.700
0.500
```

One reading gives contrast 7, two give only 1: the day that was very near in the first reading is far in the second.

## Understand The Problem

- A new day may be left out for a small `d` and counted again for a larger one.
- The contrast is worked out for each new day first and averaged after.
- The side does not depend on the data at all.

> **Note:** Real data is often kinder than this, because its readings move together and it fills far fewer directions than it has columns.

## Coming Up With The Solution

### Example 1: one tenth of the days

Take `f = 0.1`. With `d = 1` the side is 0.1. With `d = 2` it is √0.1 = 0.316228. With `d = 10` it is 0.794328: to catch a tenth of the days, the box must cover about four fifths of the range of every reading.

**Why this example?** It shows that a neighbourhood in ten readings is not a neighbourhood any more.

### Brute force

For each `d` add the first `d` squares again. With 200 readings and 60,000 pairs that is 1.2 billion additions.

### Optimal

Going from `d` to `d + 1` adds one square to each pair, so a running sum along the readings holds every `d`. The smallest and largest value over the past days give a table of new days by `d`; roots are needed only there. Mask the zeros, average each column over the rest, and use `-1` where nothing is left. The side is `f` to the power `1/d`.

## Writing The Solution

Read the input, call `contrast_by_readings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n m D) and the extra space is O(n m D).

Common mistake: Leaving out the root. Squared distances have the same order but not the same ratio, and the contrast is a ratio.

**More features do not always bring the nearest closer; often they push everyone equally far.**
