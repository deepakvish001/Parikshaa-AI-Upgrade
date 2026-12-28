## Problem

**For each day mix the sales of the earlier days, more for alike notes, less for old pages, once for every price.**

```text
Input       Output
1           0.000000
3 1 1 2     10.000000
0.00 2.00   12.384058
1.00        0.000000
0.00        10.000000
2.00        20.000000
10.00
30.00
20.00
```

With price 2 the older, more alike page and the newer, less alike page get equal points, so the mix is the plain average, 20.

## Understand The Problem

- Only days before today count, so the first day stays zero.
- Distance is counted in days, `i - j`.
- The likeness does not depend on the price.

> **Note:** Language models use this to read texts longer than those they were trained on: a price per step works at any distance.

## Coming Up With The Solution

### Example 1: three days, price 1

Day 3 has likeness 3 with day 1 and 1 with day 2. The points are 3 - 2 = 1 and 1 - 1 = 0. Take off the largest: 0 and -1. The `exp` gives 1 and 0.367879, the weights 0.731059 and 0.268941. Sales 10 and 20 mix to 12.689414.

**Why this example?** The older page wins here, but by less than its likeness alone would give.

### Brute force

Go through all pairs for each price in plain loops: eight diaries of 1200 days with 8 prices make about 46 million pairs, each with a dot product.

### Optimal

One matrix product gives all likenesses. For each price subtract price times days back, set today and later to minus infinity, and take off each row's largest point. After `exp` and division by the row sum, one more matrix product with the sales gives all days.

## Writing The Solution

Read the input, call `old_days_mix`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 (d + h c)) and the extra space is O(n^2).

Common mistake: Calling `exp` on the points directly. At 800 it is infinite, and infinite divided by infinite is not a number.

**Block first, subtract the largest, then take `exp`.**
