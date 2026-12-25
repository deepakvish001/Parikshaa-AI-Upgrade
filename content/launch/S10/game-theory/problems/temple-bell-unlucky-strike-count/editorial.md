## Problem

**For each day find the smallest winning number of strikes, or 0.**

```text
Input   Output
5 2 4   5
7       0
10      4
14      1
1
```

With k = 5 and m = 2 the losing counts are those with remainder 0 or 2 modulo 8.

## Understand The Problem

- Each day is solved on its own.
- A strike count of exactly `m` is never allowed.
- The answer is the number of strikes, not the number left.

> **Note:** The count n is so large that no table can reach it.

## Coming Up With The Solution

### Example 1: a gap near the bottom

Take k = 4 and m = 1, so strikes are 2, 3 or 4. Counts 0 and 1 are losing. Counts 2, 3, 4 and 5 can reach 0 or 1. Count 6 can only reach 4, 3 or 2, all winning, so it is losing. The period is 6.

**Why this example?** Removing one strike count makes a second losing remainder appear.

### Brute force

A table up to n tries each strike from every count. With n up to 10^15 it cannot even be stored.

### Optimal

Print the table for small k and m and the pattern is clear. When 2m is at most k, the losing counts are those with remainder 0 or m modulo k + m + 1. When m is larger, the counts with remainder 0 modulo m are losing, so the gap acts like a lower limit of m - 1. For a day, take the remainder r. If it is losing, answer 0. Otherwise try to reach each losing remainder with a strike between 1 and k that is not m, and keep the smallest.

## Writing The Solution

Read the input, call `smallestStrike`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:temple-bell-unlucky-strike-cou-run]]

The time complexity is O(1) per day and the extra space is O(1).

Common mistake: stepping to the remainder m when that would need exactly m strikes.

**When a game is too big, solve small ones and read the pattern.**
