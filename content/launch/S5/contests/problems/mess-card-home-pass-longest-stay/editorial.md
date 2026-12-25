## Problem

**Find the longest run of days that costs at most `B` after making one block of `m` days in it free.**

```text
Input       Output
5 2 5       3 1
4 6 7 2 9
```

In sample 1 the run of days 1 to 3 pays only for day 1; every longer run is too costly.

## Understand The Problem

- The free days are in a row and must lie inside the run.
- A run of at most `m` days is free.
- On equal length the earliest start wins.

> **Note:** Totals reach about 8 * 10^13, so use 64-bit numbers.

## Coming Up With The Solution

### Example 1: one large price in the middle

Prices `2 9 3 1`, pass of 1 day, card 5. Day 1: free with the pass. Days 1 to 2: pay 2. Days 1 to 3: the pass goes to the 9, pay 5. Days 1 to 4: pay 6, so the start moves to day 2 and pays 4 for `9 3 1`. The longest is 3 days from day 1.

**Why this example?** The place of the pass changes as the run grows, so it cannot be fixed in advance.

### Brute force

Try every run and every place for the pass. That is about n^3 and far too slow for 80000 days.

### Optimal

Cost with the pass is total minus the largest block of `m` days inside, and it never falls when the run is extended. So move the right end one day at a time and the left end only forward. Each new block sum enters a deque that keeps sums decreasing; blocks that start before the left end leave from the front. The front is the saving.

## Writing The Solution

Read the input, call `longestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mess-card-home-pass-longest-st-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: putting the pass on the costliest single day instead of the costliest block.

**A deque can hold block sums, not only array values.**
