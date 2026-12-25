## Problem

**Choose drilling runs of allowed length, with the needed rest between them, for the largest profit.**

```text
Input            Output
7 2 2 3 1 2      13
3 4 -5 2 2 2 1
```

A short run over hours 1 and 2 earns 7 and needs only one resting hour. The run over hours 4 to 6 earns 6 more.

## Understand The Problem

- A run is a block of drilled hours with rest on both sides, so two runs can never touch.
- The rest after a run depends on the length of that run, not of the next one.
- Choosing no run is a plan with profit 0.

> **Note:** A state with the hours of the current run needs n times r values. Choosing whole runs removes that dimension.

## Coming Up With The Solution

### Example 1: one start, two kinds of run

Let m be 3 and r be 5, and look at a run ending at hour 10. Short runs of at least 2 hours start at hours 8 or 9. Long runs start at hours 6 or 7. Each group is a window that slides right by one when the end moves to hour 11.

**Why this example?** The two windows are fed separately, because their ends need different rest afterwards.

### Brute force

From every hour, try every run length up to r. With n = 100000 and r near n this is about 5 billion steps.

### Optimal

Let P be the prefix sums and free[s] the best profit before hour s when a run may start there. A run from s to e is worth free[s] + P[e] − P[s−1]. So keep the maximum of free[s] − P[s−1] in a window of short starts and in another of long starts. Store the best short and long plan ending at e. Then free[e] is the largest of free[e−1], the short plan ending at e−1−g and the long plan ending at e−1−h.

## Writing The Solution

Read the input, call `bestDig`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tunnel-boring-machine-runs-and-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping only one best plan per ending hour. A slightly smaller plan that ends with a short run can be better later.

**When a streak has rules, jump over the whole streak and let a deque pick its start.**
