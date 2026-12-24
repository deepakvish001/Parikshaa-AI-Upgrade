## Problem

**Print the order in which the keeper opens the gates when he always picks the smallest allowed one.**

```text
Input   Output
4 3     3 1 4 2
3 1
4 2
1 2
```

Gates 3 and 4 have no earlier gate, so 3 goes first. Then gate 1 is free and beats gate 4. Gate 2 needs both 4 and 1, so it is last.

## Understand The Problem

- A rule `u v` is an arrow from `u` to `v`.
- A gate is ready when every arrow into it comes from an open gate.
- The rules have no circle, so the answer always has all `n` gates.

> **Note:** "Smallest first" must be applied at every step, among the gates that are ready at that step, not once at the start.

## Coming Up With The Solution

### Example 1: a gate that becomes ready late

Take 4 gates with rules `4 1` and `3 2`. At the start 3 and 4 are ready. Open 3, and gate 2 becomes ready. Now open 2, which is smaller than 4. Then open 4, which frees gate 1. The order is 3 2 4 1.

**Why this example?** Gate 1 has the smallest number but comes last. So sorting the numbers is not enough, and a newly freed gate can jump ahead of an older one.

### Brute force

At each step check every gate and every rule to find the smallest free gate. With 100000 gates this is billions of checks.

### Optimal

Keep `waiting[g]`, the number of closed gates that must come before `g`. All gates with `waiting = 0` go into a min-heap. Take the smallest, write it down, and lower `waiting` for each gate after it. Push a gate when its count reaches 0. Every gate and rule is handled once.

## Writing The Solution

Read the input, call `openOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canal-gates-smallest-number-fi-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: using a normal queue. It opens gates in the order they became ready, not by number.

**Indegree counts plus a min-heap give the smallest valid order.**
