## Problem

**For every start, find the best plan that can be visited with R ropes.**

```text
Input       Output
5 0         11 16 10 14 16
3 5 2 4 6
1 1 3 3
```

With no ropes only one path can be walked. From chamber 1 the best is 3 + 2 + 6 = 11.

## Understand The Problem

- The order of the passages is free, and the choice of the last one matters.
- A rope is busy only while the crew is beyond an earlier passage.

> **Note:** Let g(v, r) be the best worth on v's own side when the crew arrives with r free ropes.

## Coming Up With The Solution

### Example 1: who gets the rope

Branch A is worth 20 with one rope and 18 with none. Branch B is worth 12 and 5. With one rope in all, A last gives 20 + 5 = 25, but B last gives 12 + 18 = 30.

**Why this example?** The richer branch is not the one to keep the rope for.

### Brute force

There are 2^n plans. Even the DP with n rope levels, done again for each start, takes far too long for 50000 chambers.

### Optimal

g(v, r) is `a_v`, plus g(c, r - 1) over all branches c, plus the largest g(c, r) - g(c, r - 1). A part that needs r ropes has two branches that need r - 1, so it has at least 2^(r+1) - 1 chambers. So 15 levels are enough. For every start, solve each level twice: up for the own side, then down for the parent's side. A side must leave out its own gain, so keep the best and the second best.

## Writing The Solution

Read the input, call `bestPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ropes-left-at-cave-junctions-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: running the DP over R up to n, or giving the ropes to the richest branch.

**When a need grows only if two branches tie, it is at most log n.**
