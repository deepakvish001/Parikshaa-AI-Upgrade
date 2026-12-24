## Problem

**Choose one booth a day without repeats on neighbouring days, for the largest total joy.**

```text
Input   Output
4       28
8 6 2
9 3 1
2 8 7
5 4 4
```

The totals after each day are (8, 6, 2), (15, 11, 9), (13, 23, 22) and (28, 26, 27). The largest is 28.

## Understand The Problem

- Exactly one booth is visited each day.
- Only neighbouring days restrict each other.
- The first day has no restriction.

> **Note:** The day number alone does not say what is allowed tomorrow. The booth of today must be part of the state.

## Coming Up With The Solution

### Example 1: two days

Day 1 is 5, 4, 1 and day 2 is 6, 1, 1. After day 2 the swing total is 6 + 4 = 10, the puppet total is 1 + 5 = 6, and the chaat total is 1 + 5 = 6. The answer is 10.

**Why this example?** Taking the best booth on day 1 would give only 5 + 1 = 6.

### Brute force

Try every plan. There are about 3 times 2 to the power n of them, so 100000 days are impossible.

### Optimal

Let each of the three numbers be the best total of a plan that ends at that booth today. Today's booth adds its joy to the larger of the two other numbers of yesterday. Compute all three from the old values before you replace them. Only one day back is needed.

## Writing The Solution

Read the input, call `bestJoy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-booth-no-repeat-joy-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: choosing the best booth of each day greedily.

**Put the last choice in the state, and keep one best value for each choice.**
