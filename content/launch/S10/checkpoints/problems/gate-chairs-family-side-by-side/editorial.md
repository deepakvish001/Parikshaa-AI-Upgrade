## Problem

**For every family size, find the last moment at which enough neighbouring chairs are still empty.**

```text
Input     Output
7 4 4     4 2 0 -1
4 2 6 1
1 3 4 8
```

The empty blocks shrink as 7, 3, 3, 1, 1. A family of 1 fits even after all 4 arrivals, a family of 4 only before the first one.

## Understand The Problem

- Time `t` means the first `t` passengers are seated.
- Chairs never become empty again, so the longest block never grows with time.
- A family larger than `n` gets `-1`.

> **Note:** The families only ask. Nobody from a family sits down, so all questions look at the same history.

## Coming Up With The Solution

### Example 1: a bench of 6 chairs

Take 6 chairs and arrivals on 3 and then 5. At first the longest block is 6. After chair 3 it is 3, the chairs 4 to 6. After chair 5 it is 2. A family of 3 gets the answer 1.

**Why this example?** The longest block changes its place, so it is not enough to watch one side of the bench.

### Brute force

For each family, seat people one by one and scan the bench. This is far beyond a billion steps at the real limits.

### Optimal

Compute `best[t]`, the longest empty block after `t` arrivals. Cutting blocks is awkward but joining them is easy, so go backwards from the final bench. Store the length of each empty block at its two end chairs. Freeing a chair joins the left block, the chair and the right block in constant time. Then `best` never increases with `t`, and a binary search gives each answer.

## Writing The Solution

Read the input, call `lastMoment`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gate-chairs-family-side-by-sid-run]]

The time complexity is O(n + q log k) and the extra space is O(n + k).

Common mistake: forgetting the empty block that touches an end of the bench, or printing the first bad time in place of the last good one.

**If deleting is easy and splitting is hard, run time backwards.**
