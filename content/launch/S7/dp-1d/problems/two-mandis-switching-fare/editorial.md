## Problem

**Choose a market for every day so that earnings minus fares is as large as possible.**

```text
Input         Output
5 5           49
10 3 12 2 2
4 9 4 14 15
```

With fare 5, moving to the station after day 3 keeps 25 + 29 - 5 = 49. Moving after day 1 keeps only 47, and staying at the station all five days keeps 46.

## Understand The Problem

- `river[i]` and `station[i]` are the earnings of day `i`.
- The fare is paid only when the market changes.
- The first market is free.

> **Note:** Changing for one good day often does not repay the two fares.

## Coming Up With The Solution

### Example 1: two days apart

Take fare 3, river 6, 1, 6 and station 1, 8, 1. After day 1 the totals are 6 and 1. After day 2 they are 1 + max(6, -2) = 7 and 8 + max(1, 3) = 11. After day 3 they are 6 + max(7, 8) = 14 and 1 + max(11, 4) = 12. The answer is 14.

**Why this example?** The best plan changes twice, and the two totals show which earlier choice it came from.

### Brute force

Try all 2^n ways to choose a market per day. This is fine for ten days and hopeless for 100000.

### Optimal

Today's fare depends only on where you were yesterday. So keep two numbers: the best total that ends at the river, and the best that ends at the station. For the new river total, either you were already there, or you came from the station and paid `f`. Take the larger and add today's earnings. Do the same for the station, using the old values of both. After the last day the answer is the larger of the two.

## Writing The Solution

Read the input, call `bestEarning`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-mandis-switching-fare-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: choosing the richer market every day, or using the new river value while computing the station value.

**When the next step depends on your last choice, keep one best value for each choice.**
