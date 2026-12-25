## Problem

**Order all lots, keeping the stacking rules, so that the biggest fine is as small as it can be.**

```text
Input     Output
3 1       10
3 2 1
10 10 1
1 1 5
2 3
```

Lot 3 cannot start before lot 2 ends, so it ends at minute 3 at the earliest, which already costs 10.

## Understand The Problem

- The fine of a lot depends only on when it ends.
- A rule `u v` also gives lot `u` a hidden deadline.
- Only the largest fine counts, not the sum.

> **Note:** If a limit works, every larger limit works too.

## Coming Up With The Solution

### Example 1: an urgent lot underneath

Take lot A (2 minutes, late cut-off) on top of lot B (1 minute, cut-off 3). For a limit of 0, B must end by 3, so A must end by 3 − 1 = 2. A then ends at 2 and B at 3, so the limit 0 works.

**Why this example?** It shows that the upper lot inherits the hurry of the lower one.

### Brute force

Trying every allowed order is n! orders, and even a DP over sets needs 2^n states.

### Optimal

Binary search the largest fine `L`. A lot then needs to end by `c + L // w`. If `v` must end by `due[v]`, it starts by `due[v] − d[v]`, so `u` must end by then. Rules have `u < v`, so handling them from the largest `u` down settles every deadline once. Now each upper lot has a strictly earlier deadline than the one under it, so deadline order obeys the rules. Walk it and check each end time.

## Writing The Solution

Read the input, call `leastWorstFine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stacked-sacks-smallest-worst-f-run]]

The time complexity is O((n log n + m) · log(maximum fine)) and the extra space is O(n + m).

Common mistake: picking the ready lot with the earliest own cut-off. A lot with a late cut-off may hide a very urgent one.

**Push deadlines backwards along the rules, then deadline order is enough.**
