## Problem

**Find the longest stretch where the `t` heaviest sacks outweigh the `t` lightest by at most `d`.**

```text
Input       Output
5 2 5       3
4 5 9 3 4
```

`4 5 9` has 9 + 5 against 4 + 5, a gap of 5. Adding the 3 gives 14 against 7, a gap of 7, so no stretch of 4 works and the answer is 3.

## Understand The Problem

- Both groups have exactly `t` sacks and may share sacks.
- A stretch with exactly `t` sacks has a gap of 0.
- Adding a sack never lowers the heavy total and never raises the light one.

> **Note:** This last point is what lets the left end only move forward.

## Coming Up With The Solution

### Example 1: copies of one weight

Weights `2 2 2 8` with `t` = 2. The lightest two add to 4. The heaviest two are 8 and one 2, total 10. The gap is 6.

**Why this example?** When a weight has copies, only as many as needed may be taken.

### Brute force

Sort every stretch and add both ends. For 30000 sacks that is hundreds of millions of sorts.

### Optimal

Slide the right end, and drop sacks from the left while the window has more than `t` sacks and is unfair. Two Fenwick trees over weight store counts and totals. Walking down them from the top step finds the sum of the `c` smallest: take a whole node while its count is below `c`, then add the rest at the value reached. The heavy total is the window total minus the `len − t` smallest.

## Writing The Solution

Read the input, call `longestFair`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:heaviest-lightest-team-gap-str-run]]

The time complexity is O(n log M), M is the largest weight and the extra space is O(M).

Common mistake: adding every copy of the boundary weight, or using 32-bit totals.

**One descent gives both ends of a sorted window.**
