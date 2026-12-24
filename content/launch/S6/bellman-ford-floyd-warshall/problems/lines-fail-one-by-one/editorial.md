## Problem

**After every line failure, count the cut off pairs and add up the losses of the rest.**

```text
Input   Output
3 3 2   0 12
1 2 1   2 5
2 3 2
1 3 5
2 1
```

After line 2 fails, substation 3 is reached through line 3 only. After line 1 fails too, only substations 1 and 3 stay joined.

## Understand The Problem

- Each failure adds to the earlier ones.
- Pairs are unordered, so each is counted once.
- Cut off pairs add nothing to the sum.

> **Note:** All failures are known before we print anything, so we are free to work in any order.

## Coming Up With The Solution

### Example 1: working from the end

Take a row 1, 2, 3 whose two lines both fail. After both there are 3 cut pairs. Repair the second failure and that state is the one after the first failure, with 2 cut pairs.

**Why this example?** It shows that reading backwards turns a hard removal into an easy addition.

### Brute force

After every failure compute all losses from scratch. That is 300 heavy computations over 150 substations, too slow.

### Optimal

A removed line can spoil many entries and the table cannot tell which. An added line is simple: the best chain through it goes x to one end, across, then from the other end to y. So remove all failing lines first and run Floyd-Warshall once. Then for failures from last to first, record the two numbers, add that line back, and update every pair through it in n squared time. Finally reverse the records.

## Writing The Solution

Read the input, call `stormReport`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lines-fail-one-by-one-run]]

The time complexity is O(n³ + q · n²) and the extra space is O(n² + m).

Common mistake: recording after the repair instead of before, or forgetting to reverse the records at the end.

**When deletions are known in advance, play the film backwards.**
