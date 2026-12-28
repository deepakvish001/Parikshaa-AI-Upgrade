## Problem

**Turn a list of prices into numbers from 0 to 1, with the cheapest at 0 and the dearest at 1.**

```text
Input                           Output
2                               0.000000 0.500000 0.200000 1.000000 0.000000
5                               0.000000 0.000000 0.000000
40.00 65.00 50.00 90.00 40.00
3
25.00 25.00 25.00
```

The first shelf runs from 40 to 90 rupees. The price 50 is 10 rupees above the cheapest, and 10 out of 50 is 0.2. The second shelf has one price only, so the rule gives zeros.

## Understand The Problem

- The answer has the same length and order as the input.
- Both ends can come more than once: each cheapest item gets 0 and each dearest gets 1.
- Equal prices are a case of their own, because there is no distance to divide by.

> **Note:** This helps models that measure distance. Without it, a column in rupees would shout louder than a column that only runs from 1 to 5.

## Coming Up With The Solution

### Example 1: three packets of biscuits

Prices 15, 35 and 20. The smallest is 15 and the distance is 35 - 15 = 20. After sliding they are 0, 20 and 5. After dividing by 20 they are 0, 1 and 0.25.

**Why this example?** It shows the two moves apart: first slide, then shrink.

### Brute force

Find the smallest and the largest price in one loop and place each price in a second loop. That is right, and even 50,000 prices take only two short passes, but plain Python handles them one at a time.

### Optimal

The two ends belong to the whole shelf, so they are found once. If they are equal, return zeros at once. Otherwise subtract the smallest price from the whole array and divide the result by the distance. NumPy does each of these for all prices in one go, and it makes a new array, so the input stays as it was.

## Writing The Solution

Read the input, call `zero_to_one`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Dividing by the largest price only. The dearest item still gets 1, but the cheapest does not get 0.

**Slide to zero, then divide by the distance, and look at that distance first.**
