## Problem

**Count stretches of days where gold ≥ silver ≥ copper in total.**

```text
Input   Output
3       2
5 3 1
1 4 4
6 2 3
```

In sample 1 only day 1 alone and all three days together pass, so the count is 2.

## Understand The Problem

- A stretch is judged by its totals, not day by day.
- Equal totals are allowed.
- The count can be near 800 million.

> **Note:** Write P for the running total of gold minus silver and Q for silver minus copper, starting at 0 before day 1.

## Coming Up With The Solution

### Example 1: two heavy days

Take days (1, 3, 0) and (5, 1, 2). P goes 0, -2, 2 and Q goes 0, 3, 2. Boundary pair 0 to 2 has P up and Q up, so both days together are good.

**Why this example?** The first day fails alone, but the pair passes.

### Brute force

Extend every start day by day. That is 800 million steps.

### Optimal

A stretch from i+1 to j is good exactly when P_i ≤ P_j and Q_i ≤ Q_j. Together with i < j this is dominance in three directions. Split the indexes in two halves, solve each, then sort both halves by P and sweep, keeping the Q values of the left half in a Fenwick tree or a sorted list.

## Writing The Solution

Read the input, call `goodStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:jeweller-day-book-three-metals-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: forgetting the boundary before day 1.

**Two conditions on sums are two coordinates of a prefix point.**
