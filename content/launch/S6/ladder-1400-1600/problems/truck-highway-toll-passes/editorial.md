## Problem

**Use at most k passes so that all trips cost the least.**

```text
Input    Output
5 3 1    13
1 5 3
2 4 2
2 1 50
1 2 9
3 1
4 1
3 4
```

The tolls add to 20. The single pass can save 7 or 6, so it goes on highway 1-2 and the total is 13.

## Understand The Problem

- A pass is for one highway and works for all trips.
- At most `k` passes can be bought, and you may buy fewer.
- A highway nobody uses costs 0 without any pass.

> **Note:** Trips never split, so only the number of trips on each highway matters.

## Coming Up With The Solution

### Example 1: three highways and two passes

Say the tolls on three highways come to 12, 9 and 30, and their passes cost 5, 11 and 10. The savings are 7, nothing and 20. With k = 1 buy the third pass and pay 51 - 20 = 31. With k = 2 also buy the first and pay 24.

**Why this example?** The second pass costs more than the tolls, so it is never bought, even if a pass is left.

### Brute force

Walk every trip highway by highway to count, which is 900 million steps for long trips. Then try every number of passes road by road.

### Optimal

Add 1 at `u`, 1 at `v`, and subtract 2 at their lowest common ancestor. Adding each town into its parent from n down gives the count on the highway above it. Heavy paths find the ancestor fast. Start by paying every toll. A pass on a highway saves `count * t - s`, and the savings are independent. So sort the positive ones and subtract the `k` largest. Use 64-bit numbers.

## Writing The Solution

Read the input, call `cheapestTolls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:truck-highway-toll-passes-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: buying a pass everywhere it helps and forgetting the limit, or picking passes by the busiest highway instead of the largest saving.

**When choices are independent and only their number is limited, take the k best gains.**
